<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PassOnRecord extends Model
{
    protected $fillable = [
    'calf_id',
    'from_beneficiary_id',
    'to_beneficiary_id',
    'approved_by',
    'status',
    'pass_on_date',
    'notes',
];
    public function calf()
{
    return $this->belongsTo(Calf::class);
}

public function fromBeneficiary()
{
    return $this->belongsTo(Beneficiary::class, 'from_beneficiary_id');
}

public function toBeneficiary()
{
    return $this->belongsTo(Beneficiary::class, 'to_beneficiary_id');
}

public function approver()
{
    return $this->belongsTo(User::class, 'approved_by');
}
}
