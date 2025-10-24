<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('rate_limits', function (Blueprint $table) {
            $table->enum('request_type', ['frontend', 'curl', 'other'])->default('other')->after('endpoint');
            $table->string('user_agent')->nullable()->after('request_type');
        });
    }

    public function down()
    {
        Schema::table('rate_limits', function (Blueprint $table) {
            $table->dropColumn(['request_type', 'user_agent']);
        });
    }
};