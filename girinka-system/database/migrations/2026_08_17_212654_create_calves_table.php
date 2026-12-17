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
        Schema::create('calves', function (Blueprint $table) {
    $table->id();
    $table->foreignId('mother_cow_id')->constrained('cows');
    $table->string('tag_number', 50)->unique();
    $table->date('birth_date');
    $table->enum('gender', ['male', 'female']);
    $table->enum('status', ['with_mother', 'eligible_for_pass_on', 'passed_on'])->default('with_mother');
    $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('calves');
    }
};
