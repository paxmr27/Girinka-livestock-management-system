<?php

namespace App\Http\Controllers;

use App\Models\Beneficiary;
use App\Models\Calf;
use App\Models\Cow;
use App\Models\PassOnRecord;
use App\Models\Vaccination;
use App\Models\VeterinaryVisit;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function summary()
    {
        $cowsBySector = DB::table('cows')
            ->join('beneficiaries', 'cows.beneficiary_id', '=', 'beneficiaries.id')
            ->join('villages', 'beneficiaries.village_id', '=', 'villages.id')
            ->join('sectors', 'villages.sector_id', '=', 'sectors.id')
            ->select('sectors.name', DB::raw('COUNT(cows.id) as total'))
            ->groupBy('sectors.name')
            ->orderByDesc('total')
            ->get();

        return response()->json([
            'beneficiaries' => Beneficiary::count(),
            'cows_total' => Cow::count(),
            'cows_by_status' => Cow::select('status', DB::raw('COUNT(*) as total'))
                ->groupBy('status')->pluck('total', 'status'),
            'calves_by_status' => Calf::select('status', DB::raw('COUNT(*) as total'))
                ->groupBy('status')->pluck('total', 'status'),
            'visits_by_status' => VeterinaryVisit::select('status', DB::raw('COUNT(*) as total'))
                ->groupBy('status')->pluck('total', 'status'),
            'pass_on_by_status' => PassOnRecord::select('status', DB::raw('COUNT(*) as total'))
                ->groupBy('status')->pluck('total', 'status'),
            'vaccinations_due_soon' => Vaccination::whereBetween(
                'next_due_date',
                [Carbon::today(), Carbon::today()->addDays(7)]
            )->count(),
            'cows_by_sector' => $cowsBySector,
        ]);
    }
}