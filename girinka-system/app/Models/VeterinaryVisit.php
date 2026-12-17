<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VeterinaryVisit extends Model
{
    protected $fillable = [
    'cow_id',
    'veterinarian_id',
    'scheduled_date',
    'status',
    'notes',
];
  public function cow()
{
    return $this->belongsTo(Cow::class);
}

public function veterinarian()
{
    return $this->belongsTo(User::class, 'veterinarian_id');
}

public function healthRecords()
{
    return $this->hasMany(CowHealthRecord::class, 'visit_id');
}

public function vaccinations()
{
    return $this->hasMany(Vaccination::class, 'visit_id');
}

public function treatments()
{
    return $this->hasMany(Treatment::class, 'visit_id');
}
}
