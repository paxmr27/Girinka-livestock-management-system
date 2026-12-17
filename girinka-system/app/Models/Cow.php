<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cow extends Model
{
  protected $fillable = [
    'beneficiary_id',
    'tag_number',
    'breed',
    'birth_date',
    'gender',
    'distribution_date',
    'status',
]; 
public function beneficiary()
{
    return $this->belongsTo(Beneficiary::class);
}

public function calves()
{
    return $this->hasMany(Calf::class, 'mother_cow_id');
}

public function veterinaryVisits()
{
    return $this->hasMany(VeterinaryVisit::class);
}

public function healthRecords()
{
    return $this->hasMany(CowHealthRecord::class);
}

public function vaccinations()
{
    return $this->hasMany(Vaccination::class);
}

public function treatments()
{
    return $this->hasMany(Treatment::class);
}
}
