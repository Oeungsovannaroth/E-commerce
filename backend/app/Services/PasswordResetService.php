<?php

namespace App\Services;

use App\Models\User;
use App\Models\OtpVerification;
use Carbon\Carbon;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;

class PasswordResetService
{
    /**
     * Request password reset token.
     */
    public function sendResetToken(string $email): void
    {
        $user = User::where('email', $email)->first();

        // Prevent account enumeration: do not fail if user doesn't exist.
        if (! $user) {
            Log::info("Password reset requested for non-existent email: {$email}");
            return;
        }

        // Throttle requests (e.g. 60 seconds)
        $recentReset = OtpVerification::where('identifier', $email)
            ->where('type', 'password_reset')
            ->where('created_at', '>=', Carbon::now()->subMinute())
            ->first();

        if ($recentReset) {
            throw new \Exception('Please wait 60 seconds before requesting another password reset.');
        }

        // Generate reset token (stored as hashed token in the otp field)
        $token = Str::random(64);

        // Invalidate old tokens
        OtpVerification::where('identifier', $email)
            ->where('type', 'password_reset')
            ->delete();

        // Save token
        OtpVerification::create([
            'user_id' => $user->id,
            'type' => 'password_reset',
            'identifier' => $email,
            'otp' => Hash::make($token),
            'expires_at' => Carbon::now()->addHours(2), // 2 hours validity
            'attempts' => 0,
        ]);

        // Log reset token link locally
        Log::info("Password reset link for [{$email}]: http://localhost:5173/reset-password?token={$token}&email=" . urlencode($email));
    }

    /**
     * Reset the user password.
     */
    public function resetPassword(string $email, string $token, string $newPassword): void
    {
        $resetRecord = OtpVerification::where('identifier', $email)
            ->where('type', 'password_reset')
            ->whereNull('verified_at')
            ->first();

        if (! $resetRecord) {
            throw new \Exception('Invalid or expired password reset request.');
        }

        if ($resetRecord->expires_at->isPast()) {
            $resetRecord->delete();
            throw new \Exception('Password reset link has expired.');
        }

        // Verify token matching
        if (! Hash::check($token, $resetRecord->otp)) {
            $resetRecord->increment('attempts');
            if ($resetRecord->attempts >= 5) {
                $resetRecord->delete();
            }
            throw new \Exception('Invalid or expired password reset token.');
        }

        $user = User::where('email', $email)->first();
        if (! $user) {
            throw new \Exception('User not found.');
        }

        // Update password
        $user->update([
            'password' => Hash::make($newPassword)
        ]);

        // Delete reset tokens
        OtpVerification::where('identifier', $email)
            ->where('type', 'password_reset')
            ->delete();
    }
}
