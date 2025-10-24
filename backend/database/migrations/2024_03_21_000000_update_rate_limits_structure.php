<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('rate_limits', function (Blueprint $table) {
            // Remove old columns if they exist
            if (Schema::hasColumn('rate_limits', 'requests_per_minute')) {
                $table->dropColumn('requests_per_minute');
            }
            if (Schema::hasColumn('rate_limits', 'is_frontend_exempt')) {
                $table->dropColumn('is_frontend_exempt');
            }

            // Add new columns if they don't exist
            if (!Schema::hasColumn('rate_limits', 'ip_address')) {
                $table->string('ip_address')->after('user_id');
            }
            if (!Schema::hasColumn('rate_limits', 'endpoint')) {
                $table->string('endpoint')->after('ip_address');
            }
            if (!Schema::hasColumn('rate_limits', 'requests_count')) {
                $table->integer('requests_count')->default(0)->after('endpoint');
            }
            if (!Schema::hasColumn('rate_limits', 'last_request_at')) {
                $table->timestamp('last_request_at')->nullable()->after('requests_count');
            }
            if (!Schema::hasColumn('rate_limits', 'max_requests')) {
                $table->integer('max_requests')->default(60)->after('last_request_at');
            }
            if (!Schema::hasColumn('rate_limits', 'time_window')) {
                $table->integer('time_window')->default(60)->after('max_requests');
            }
        });
    }

    public function down()
    {
        Schema::table('rate_limits', function (Blueprint $table) {
            // Remove new columns
            $table->dropColumn([
                'ip_address',
                'endpoint',
                'requests_count',
                'last_request_at',
                'max_requests',
                'time_window'
            ]);

            // Restore old columns
            $table->integer('requests_per_minute')->default(60);
            $table->boolean('is_frontend_exempt')->default(false);
        });
    }
}; 