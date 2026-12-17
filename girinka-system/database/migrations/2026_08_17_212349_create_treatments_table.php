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
        Schema::create('treatments', function (Blueprint $table) {
    $table->id();
    $table->foreignId('cow_id')->constrained('cows');
    $table->foreignId('visit_id')->nullable()->constrained('veterinary_visits');
    $table->string('diagnosis', 255);
    $table->text('treatment_given');
    $table->date('treatment_date');
    $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('treatments');
    }
};
