<?php

namespace App\Services;

use App\Models\User;
use App\Models\EmailVerification;
use Carbon\Carbon;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;

class EmailVerificationService
{
    /**
     * Send verification email token.
     */
    public function sendVerification(User $user): string
    {
        if ($user->email_verified_at) {
            throw new \Exception('Email is already verified.');
        }

        // Limit verification requests (throttle 60s)
        $recentToken = EmailVerification::where('user_id', $user->id)
            ->where('created_at', '>=', Carbon::now()->subMinute())
            ->first();

        if ($recentToken) {
            throw new \Exception('Please wait 60 seconds before requesting a new verification email.');
        }

        // Generate token
        $token = Str::random(64);

        // Invalidate old tokens
        EmailVerification::where('user_id', $user->id)->delete();

        // Save new token
        EmailVerification::create([
            'user_id' => $user->id,
            'email' => $user->email,
            'token' => $token,
            'expires_at' => Carbon::now()->addHours(24), // 24 hours validity
        ]);

        // Log token locally (simulating Email sending)
        Log::info("Email verification link generated for [{$user->email}]: http://localhost:5173/verify-email?token={$token}");

        return $token;
    }

    /**
     * Verify the email token.
     */
    public function verify(string $token): User
    {
        $verification = EmailVerification::where('token', $token)->first();

        if (! $verification) {
            throw new \Exception('Invalid verification token.');
        }

        if ($verification->expires_at->isPast()) {
            $verification->delete();
            throw new \Exception('Verification link has expired.');
        }

        if ($verification->verified_at) {
            throw new \Exception('Verification link already used.');
        }

        $user = User::find($verification->user_id);
        if (! $user) {
            throw new \Exception('User not found.');
        }

        // Update user verified state
        $user->update([
            'email_verified_at' => Carbon::now()
        ]);

        // Update verification record
        $verification->update([
            'verified_at' => Carbon::now()
        ]);

        return $user;
    }
}
