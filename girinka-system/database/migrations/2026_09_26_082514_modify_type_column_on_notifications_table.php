<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement("ALTER TABLE notifications MODIFY COLUMN type ENUM('vet_visit','vaccination','pass_on_deadline','pass_on_update','health_alert','system_activity') NOT NULL");
    }

    public function down(): void
    {
        DB::statement("ALTER TABLE notifications MODIFY COLUMN type ENUM('vet_visit','vaccination','pass_on_deadline','health_alert') NOT NULL");
    }
};