@echo off
title MusicMind Laravel Auto-Setup
echo =======================================================
echo          MUSICMIND - LARAVEL BACKEND SETUP             
echo =======================================================
echo.
echo [1/3] Mengunduh Boilerplate Laravel via Composer...
echo (Ini memerlukan beberapa menit, mohon tunggu...)
echo.
call composer create-project laravel/laravel musicmind-api

if not exist musicmind-api (
    echo.
    echo [ERROR] Gagal membuat proyek Laravel. Pastikan PHP dan Composer telah terinstal dengan benar!
    echo Coba jalankan "composer --version" di command prompt Anda.
    pause
    exit /b
)

echo.
echo [2/3] Menyalin Berkas API Kustom MusicMind...
echo.
copy /Y "musicmind-api-custom\routes\api.php" "musicmind-api\routes\api.php"
copy /Y "musicmind-api-custom\app\Http\Controllers\MusicApiController.php" "musicmind-api\app\Http\Controllers\MusicApiController.php"

echo.
echo [3/3] Mengonfigurasi Dukungan API Laravel 11...
cd musicmind-api
call php artisan install:api --no-interaction

echo.
echo =======================================================
echo            SETUP BERHASIL SELESAI!                     
echo =======================================================
echo.
echo Server Backend Laravel Anda sudah siap digunakan!
echo.
echo Cara menjalankan server Laravel:
echo 1. Buka terminal baru
echo 2. Ketik: cd musicmind-api
echo 3. Ketik: php artisan serve
echo.
echo Server akan berjalan di http://localhost:8000
echo.
pause
