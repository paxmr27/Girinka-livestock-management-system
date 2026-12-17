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
        Schema::create('veterinary_visits', function (Blueprint $table) {
    $table->id();
    $table->foreignId('cow_id')->constrained('cows');
    $table->foreignId('veterinarian_id')->constrained('users');
    $table->date('scheduled_date');
    $table->enum('status', ['scheduled', 'completed', 'missed'])->default('scheduled');
    $table->text('notes')->nullable();
    $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('veterinary_visits');
    }
};
