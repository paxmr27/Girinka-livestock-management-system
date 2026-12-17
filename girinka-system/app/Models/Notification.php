<?php


namespace App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    protected $fillable = [
    'user_id',
    'type',
    'title',
    'message',
    'related_id',
    'is_read',
];
    public function user()
{
    return $this->belongsTo(User::class);
}


public static function notifyAdmins(string $title, string $message, ?int $relatedId = null): void
{
    $adminIds = User::whereHas('role', function ($query) {
        $query->where('name', 'Administrator');
    })->pluck('id');

    foreach ($adminIds as $adminId) {
        self::create([
            'user_id' => $adminId,
            'type' => 'system_activity',
            'title' => $title,
            'message' => $message,
            'related_id' => $relatedId,
        ]);
    }
}
}