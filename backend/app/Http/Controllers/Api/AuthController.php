<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\ChangePasswordRequest;
use App\Http\Requests\Auth\ForgotPasswordRequest;
use App\Http\Requests\Auth\ResetPasswordRequest;
use App\Http\Requests\Auth\SendOtpRequest;
use App\Http\Requests\Auth\VerifyOtpRequest;
use App\Services\OtpService;
use App\Services\EmailVerificationService;
use App\Services\PasswordResetService;
use App\Models\LoginHistory;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    protected $otpService;
    protected $emailVerificationService;
    protected $passwordResetService;

    public function __construct(
        OtpService $otpService,
        EmailVerificationService $emailVerificationService,
        PasswordResetService $passwordResetService
    ) {
        $this->otpService = $otpService;
        $this->emailVerificationService = $emailVerificationService;
        $this->passwordResetService = $passwordResetService;
    }

    public function register(RegisterRequest $request)
    {
        try {
            $user = User::create([
                'first_name' => $request->first_name,
                'last_name' => $request->last_name,
                'email' => $request->email,
                'phone_number' => $request->phone_number,
                'password' => Hash::make($request->password),
                'status' => 'active',
            ]);

            // Assign default role if exists
            // $defaultRole = \App\Models\Role::where('slug', 'customer')->first();
            // if ($defaultRole) {
            //     $user->roles()->attach($defaultRole->_id);
            // }

            // Generate token
            $token = $user->createToken('auth_token')->plainTextToken;

            // Send Email Verification
            $this->emailVerificationService->sendVerificationEmail($user);

            return response()->json([
                'message' => 'User registered successfully',
                'access_token' => $token,
                'token_type' => 'Bearer',
                'user' => $user
            ], 201);
        } catch (\Exception $e) {
            Log::error('Registration error: ' . $e->getMessage());
            return response()->json(['message' => 'Registration failed'], 500);
        }
    }

    public function login(LoginRequest $request)
    {
        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            // Record failed attempt
            if ($user) {
                \App\Models\LoginAttempt::create([
                    'email' => $request->email,
                    'ip_address' => $request->ip(),
                    'user_agent' => $request->userAgent(),
                    'is_successful' => false
                ]);
            }
            return response()->json([
                'message' => 'Invalid credentials'
            ], 401);
        }

        if ($user->status !== 'active') {
            return response()->json([
                'message' => 'Account is not active'
            ], 403);
        }

        // Record successful login
        LoginHistory::create([
            'user_id' => $user->_id,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent()
        ]);
        
        \App\Models\LoginAttempt::create([
            'email' => $request->email,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'is_successful' => true
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Logged in successfully',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully'
        ]);
    }

    public function me(Request $request)
    {
        return response()->json([
            'user' => $request->user()->load(['roles.permissions'])
        ]);
    }

    public function forgotPassword(ForgotPasswordRequest $request)
    {
        $user = User::where('email', $request->email)->first();
        
        $this->passwordResetService->sendResetLink($user);

        return response()->json([
            'message' => 'Password reset link sent to your email'
        ]);
    }

    public function resetPassword(ResetPasswordRequest $request)
    {
        $success = $this->passwordResetService->resetPassword(
            $request->email,
            $request->token,
            $request->password
        );

        if (!$success) {
            return response()->json(['message' => 'Invalid or expired reset token'], 400);
        }

        return response()->json(['message' => 'Password has been reset successfully']);
    }

    public function changePassword(ChangePasswordRequest $request)
    {
        $user = $request->user();

        if (!Hash::check($request->current_password, $user->password)) {
            return response()->json([
                'message' => 'Current password does not match'
            ], 400);
        }

        $user->password = Hash::make($request->new_password);
        $user->save();

        return response()->json([
            'message' => 'Password changed successfully'
        ]);
    }

    public function sendOtp(SendOtpRequest $request)
    {
        $identifier = $request->email ?? $request->phone_number;
        $user = User::where('email', $identifier)->orWhere('phone_number', $identifier)->first();
        
        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        $otp = $this->otpService->generateOtp($user->_id, $request->type);
        
        // TODO: Actually send the OTP via SMS/Email (Mocking for now)
        Log::info("OTP for user {$identifier} is {$otp->otp_code}");

        return response()->json([
            'message' => 'OTP sent successfully (check logs)'
        ]);
    }

    public function verifyOtp(VerifyOtpRequest $request)
    {
        $identifier = $request->email ?? $request->phone_number;
        $user = User::where('email', $identifier)->orWhere('phone_number', $identifier)->first();
        
        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        $isValid = $this->otpService->verifyOtp($user->_id, $request->type, $request->otp_code);

        if (!$isValid) {
            return response()->json(['message' => 'Invalid or expired OTP'], 400);
        }

        return response()->json(['message' => 'OTP verified successfully']);
    }

    public function verifyEmail(Request $request)
    {
        $request->validate(['token' => 'required|string']);
        
        $success = $this->emailVerificationService->verifyEmail($request->token);

        if (!$success) {
            return response()->json(['message' => 'Invalid or expired verification token'], 400);
        }

        return response()->json(['message' => 'Email verified successfully']);
    }

    public function sendEmailVerification(Request $request)
    {
        $user = $request->user();
        
        if ($user->email_verified_at) {
            return response()->json(['message' => 'Email is already verified'], 400);
        }

        $this->emailVerificationService->sendVerificationEmail($user);

        return response()->json(['message' => 'Verification email sent']);
    }
}
