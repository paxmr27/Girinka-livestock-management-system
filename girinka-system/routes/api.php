<?php
use App\Http\Controllers\VillageController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\PassOnRecordController;
use App\Http\Controllers\CalfController;
use App\Http\Controllers\HealthRecordController;
use App\Http\Controllers\VaccinationController;
use App\Http\Controllers\TreatmentController;
use App\Http\Controllers\VeterinaryVisitController;
use App\Http\Controllers\CowController;
use App\Http\Controllers\BeneficiaryController;
use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SectorController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\UserController;

// Public Routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/test', function () {
    return response()->json(['message' => 'Laravel is connected!']);
});

// Protected Routes (Requires Bearer Token)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::post('/logout', [AuthController::class, 'logout']);
});

Route::get('/admin-only', function () {
    return response()->json(['message' => 'Welcome, Administrator!']);
})->middleware(['auth:sanctum', 'role:Administrator']);

Route::middleware(['auth:sanctum', 'role:Administrator,Agriculture Officer'])->group(function () {
    Route::apiResource('beneficiaries', BeneficiaryController::class)->except(['index']);
});

Route::middleware(['auth:sanctum', 'role:Administrator,Agriculture Officer,Veterinarian'])->group(function () {
    Route::get('/beneficiaries', [BeneficiaryController::class, 'index']);
});
Route::middleware(['auth:sanctum', 'role:Administrator,Agriculture Officer,Veterinarian'])->group(function () {
    Route::apiResource('cows', CowController::class);
});

Route::middleware(['auth:sanctum', 'role:Administrator,Agriculture Officer,Veterinarian'])->group(function () {
    Route::apiResource('veterinary-visits', VeterinaryVisitController::class);
});

Route::middleware(['auth:sanctum', 'role:Administrator,Agriculture Officer,Veterinarian'])->group(function () {
    Route::apiResource('health-records', HealthRecordController::class);
    Route::apiResource('vaccinations', VaccinationController::class);
    Route::apiResource('treatments', TreatmentController::class);
});

Route::middleware(['auth:sanctum', 'role:Administrator,Agriculture Officer,Veterinarian'])->group(function () {
    Route::apiResource('calves', CalfController::class);
});

Route::middleware(['auth:sanctum', 'role:Administrator,Agriculture Officer,Veterinarian'])->group(function () {
    Route::apiResource('pass-on-records', PassOnRecordController::class)->except(['update']);
});

Route::middleware(['auth:sanctum', 'role:Administrator,Agriculture Officer'])->group(function () {
    Route::post('/pass-on-records/{id}/approve', [PassOnRecordController::class, 'approve']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::get('/notifications/{id}', [NotificationController::class, 'show']);
    Route::delete('/notifications/{id}', [NotificationController::class, 'destroy']);
    Route::post('/notifications/{id}/mark-read', [NotificationController::class, 'markAsRead']);
});

Route::middleware(['auth:sanctum', 'role:Administrator,Agriculture Officer'])->group(function () {
    Route::post('/notifications', [NotificationController::class, 'store']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/villages', [VillageController::class, 'index']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/veterinarians', [AuthController::class, 'veterinarians']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/my-cows', [CowController::class, 'myCows']);
});
Route::middleware(['auth:sanctum', 'role:Administrator'])->group(function () {
    Route::get('/roles', [AuthController::class, 'roles']);
});
// Viewing sectors/villages — any authenticated user (needed for dropdowns)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/sectors', [SectorController::class, 'index']);
});

Route::middleware(['auth:sanctum', 'role:Administrator'])->group(function () {
    Route::post('/sectors', [SectorController::class, 'store']);
    Route::delete('/sectors/{id}', [SectorController::class, 'destroy']);
    Route::post('/villages', [VillageController::class, 'store']);
    Route::delete('/villages/{id}', [VillageController::class, 'destroy']);
});

Route::middleware(['auth:sanctum', 'role:Administrator,Agriculture Officer'])->group(function () {
    Route::get('/reports/summary', [ReportController::class, 'summary']);
});

Route::middleware(['auth:sanctum', 'role:Administrator'])->group(function () {
    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users/{id}/reset-password', [UserController::class, 'resetPassword']);
});