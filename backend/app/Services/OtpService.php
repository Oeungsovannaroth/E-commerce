<?php

namespace App\Services;

use App\Models\OtpVerification;
use Carbon\Carbon;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;

class OtpService
{
    /**
     * Generate a new OTP.
     */
    public function generateOtp(string $identifier, string $type, ?string $userId = null): string
    {
        // 1. Limit resend frequency (e.g., 60 seconds throttle)
        $recentOtp = OtpVerification::where('identifier', $identifier)
            ->where('type', $type)
            ->where('created_at', '>=', Carbon::now()->subMinute())
            ->first();

        if ($recentOtp) {
            throw new \Exception('Please wait 60 seconds before requesting a new OTP.');
        }

        // 2. Generate random 6-digit code
        $otpCode = (string) rand(100000, 999999);

        // 3. Invalidate previous unverified OTPs of the same type/identifier
        OtpVerification::where('identifier', $identifier)
            ->where('type', $type)
            ->whereNull('verified_at')
            ->delete();

        // 4. Hash and save the OTP
        OtpVerification::create([
            'user_id' => $userId,
            'type' => $type,
            'identifier' => $identifier,
            'otp' => Hash::make($otpCode),
            'expires_at' => Carbon::now()->addMinutes(5), // 5 minutes expiration
            'attempts' => 0,
        ]);

        // 5. Log OTP locally (simulating SMS/Email dispatch)
        Log::info("OTP generated for [{$identifier}] type [{$type}]: {$otpCode}");

        return $otpCode;
    }

    /**
     * Verify an OTP.
     */
    public function verifyOtp(string $identifier, string $type, string $otpCode): bool
    {
        $otpRecord = OtpVerification::where('identifier', $identifier)
            ->where('type', $type)
            ->whereNull('verified_at')
            ->first();

        if (! $otpRecord) {
            throw new \Exception('No active OTP request found.');
        }

        // Check if expired
        if ($otpRecord->expires_at->isPast()) {
            $otpRecord->delete();
            throw new \Exception('OTP has expired.');
        }

        // Limit verification attempts to 5
        if ($otpRecord->attempts >= 5) {
            $otpRecord->delete();
            throw new \Exception('Too many failed attempts. Please request a new OTP.');
        }

        // Increment attempts
        $otpRecord->increment('attempts');

        // Check matching
        if (! Hash::check($otpCode, $otpRecord->otp)) {
            return false;
        }

        // Mark as verified
        $otpRecord->update([
            'verified_at' => Carbon::now()
        ]);

        return true;
    }
}
