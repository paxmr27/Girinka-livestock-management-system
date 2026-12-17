<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CowHealthRecord extends Model
{
    protected $fillable = [
    'cow_id',
    'visit_id',
    'health_status',
    'description',
    'record_date',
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
