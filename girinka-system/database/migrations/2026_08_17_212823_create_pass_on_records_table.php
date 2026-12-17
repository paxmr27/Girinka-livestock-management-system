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
        Schema::create('pass_on_records', function (Blueprint $table) {
    $table->id();
    $table->foreignId('calf_id')->constrained('calves');
    $table->foreignId('from_beneficiary_id')->constrained('beneficiaries');
    $table->foreignId('to_beneficiary_id')->constrained('beneficiaries');
    $table->foreignId('approved_by')->nullable()->constrained('users');
    $table->enum('status', ['pending', 'approved', 'completed', 'rejected'])->default('pending');
    $table->date('pass_on_date')->nullable();
    $table->text('notes')->nullable();
    $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
       Schema::dropIfExists('pass_on_records');
    }
};
