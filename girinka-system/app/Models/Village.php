<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Village extends Model
{
protected $fillable = ['sector_id', 'name'];
public function sector()
{
    return $this->belongsTo(Sector::class);
}

public function beneficiaries()
{
    return $this->hasMany(Beneficiary::class);
}
}
