<?php

use Illuminate\Database\Migrations\Migration;
use MongoDB\Laravel\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    protected $connection = 'mongodb';

    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::connection('mongodb')->create('users', function (Blueprint $collection) {
            $collection->unique('email');
            $collection->index('phone', 'users_phone_unique', null, ['sparse' => true, 'unique' => true]);
            $collection->index('status');
            $collection->index('customer_group_id');
        });

        Schema::connection('mongodb')->create('customer_profiles', function (Blueprint $collection) {
            $collection->index('user_id');
        });

        Schema::connection('mongodb')->create('customer_groups', function (Blueprint $collection) {
            $collection->unique('name');
        });

        Schema::connection('mongodb')->create('addresses', function (Blueprint $collection) {
            $collection->index('user_id');
        });

        Schema::connection('mongodb')->create('roles', function (Blueprint $collection) {
            $collection->unique('name');
        });

        Schema::connection('mongodb')->create('permissions', function (Blueprint $collection) {
            $collection->unique('name');
        });

        Schema::connection('mongodb')->create('user_roles', function (Blueprint $collection) {
            $collection->index('user_id');
            $collection->index('role_id');
        });

        Schema::connection('mongodb')->create('role_permissions', function (Blueprint $collection) {
            $collection->index('role_id');
            $collection->index('permission_id');
        });

        Schema::connection('mongodb')->create('email_verifications', function (Blueprint $collection) {
            $collection->index('user_id');
            $collection->index('token');
        });

        Schema::connection('mongodb')->create('otp_verifications', function (Blueprint $collection) {
            $collection->index('user_id');
            $collection->index('identifier');
        });

        Schema::connection('mongodb')->create('login_histories', function (Blueprint $collection) {
            $collection->index('user_id');
        });

        Schema::connection('mongodb')->create('login_attempts', function (Blueprint $collection) {
            $collection->index('email');
            $collection->index('ip_address');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::connection('mongodb')->dropIfExists('users');
        Schema::connection('mongodb')->dropIfExists('customer_profiles');
        Schema::connection('mongodb')->dropIfExists('customer_groups');
        Schema::connection('mongodb')->dropIfExists('addresses');
        Schema::connection('mongodb')->dropIfExists('roles');
        Schema::connection('mongodb')->dropIfExists('permissions');
        Schema::connection('mongodb')->dropIfExists('user_roles');
        Schema::connection('mongodb')->dropIfExists('role_permissions');
        Schema::connection('mongodb')->dropIfExists('email_verifications');
        Schema::connection('mongodb')->dropIfExists('otp_verifications');
        Schema::connection('mongodb')->dropIfExists('login_histories');
        Schema::connection('mongodb')->dropIfExists('login_attempts');
    }
};
