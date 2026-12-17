<?php

namespace App\Console\Commands;

use App\Models\Notification;
use App\Models\Vaccination;
use Carbon\Carbon;
use Illuminate\Console\Command;

class CheckVaccinationReminders extends Command
{
    protected $signature = 'vaccinations:check-reminders';

    protected $description = 'Notify beneficiaries about upcoming vaccination due dates';

    public function handle(): void
    {
        $upcoming = Vaccination::with('cow.beneficiary.user')
            ->whereNotNull('next_due_date')
            ->whereBetween('next_due_date', [Carbon::today(), Carbon::today()->addDays(7)])
            ->get();

        $count = 0;

        foreach ($upcoming as $vaccination) {
            $alreadyNotified = Notification::where('type', 'vaccination')
                ->where('related_id', $vaccination->id)
                ->exists();

            if ($alreadyNotified) {
                continue;
            }

            $beneficiaryUser = $vaccination->cow->beneficiary->user ?? null;

            if (!$beneficiaryUser) {
                continue;
            }

            Notification::create([
                'user_id' => $beneficiaryUser->id,
                'type' => 'vaccination',
                'title' => 'Vaccination Due Soon',
                'message' => "Your cow ({$vaccination->cow->tag_number}) is due for its \"{$vaccination->vaccine_name}\" vaccination on {$vaccination->next_due_date}.",
                'related_id' => $vaccination->id,
            ]);

            $count++;
        }

        $this->info("Vaccination reminder check complete. {$count} notification(s) created.");
    }
}