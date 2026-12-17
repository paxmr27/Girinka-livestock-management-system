<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('cow_health_records', function (Blueprint $table) {
    $table->id();
    $table->foreignId('cow_id')->constrained('cows');
    $table->foreignId('visit_id')->nullable()->constrained('veterinary_visits');
    $table->string('health_status', 100);
    $table->text('description')->nullable();
    $table->date('record_date');
    $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cow_health_records');
    }
};
