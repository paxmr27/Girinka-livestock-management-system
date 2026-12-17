<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Calf extends Model
{
    protected $fillable = [
    'mother_cow_id',
    'tag_number',
    'birth_date',
    'gender',
    'status',
];
    public function motherCow()
{
    return $this->belongsTo(Cow::class, 'mother_cow_id');
}

public function passOnRecords()
{
    return $this->hasMany(PassOnRecord::class);
}
}
