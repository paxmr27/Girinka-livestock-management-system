<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vaccination extends Model
{
  protected $fillable = [
    'cow_id',
    'visit_id',
    'vaccine_name',
    'date_administered',
    'next_due_date',
];
public function cow()
{
    return $this->belongsTo(Cow::class);
}

public function visit()
{
    return $this->belongsTo(VeterinaryVisit::class, 'visit_id');
}
}
