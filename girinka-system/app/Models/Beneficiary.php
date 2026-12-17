<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Beneficiary extends Model
{
    protected $fillable = [
        'user_id',
        'village_id',
        'national_id',
        'household_size',
        'address_details',
        'registration_date',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function village()
    {
        return $this->belongsTo(Village::class);
    }

    public function cows()
    {
        return $this->hasMany(Cow::class);
    }
}