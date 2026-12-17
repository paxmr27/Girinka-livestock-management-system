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
        Schema::create('cows', function (Blueprint $table) {
    $table->id();
    $table->foreignId('beneficiary_id')->constrained('beneficiaries');
    $table->string('tag_number', 50)->unique();
    $table->string('breed', 100);
    $table->date('birth_date');
    $table->enum('gender', ['male', 'female']);
    $table->date('distribution_date');
    $table->enum('status', ['active', 'passed_on', 'deceased'])->default('active');
    $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cows');
    }
};
