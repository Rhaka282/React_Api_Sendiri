<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MusicApiController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Di sini Anda dapat mendaftarkan rute API untuk aplikasi Anda. Rute-rute ini
| dimuat oleh RouteServiceProvider atau file konfigurasi bootstrap Laravel Anda.
|
*/

// Menambahkan Middleware CORS langsung jika diperlukan, 
// atau rute normal yang responsnya telah dilengkapi header CORS di controller.
Route::options('{any}', function() {
    return response()->json([])
        ->header('Access-Control-Allow-Origin', '*')
        ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
})->where('any', '.*');

Route::get('/songs/mood/{mood}', [MusicApiController::class, 'getSongsByMood']);
Route::get('/mood-logs', [MusicApiController::class, 'getMoodLogs']);
Route::post('/mood-logs', [MusicApiController::class, 'storeMoodLog']);
