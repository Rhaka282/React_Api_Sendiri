@echo off
title MusicMind Full-Stack Launcher
echo =======================================================
echo          MUSICMIND - FULLSTACK APP LAUNCHER            
echo =======================================================
echo.

:: Memeriksa apakah Laravel folder sudah terbuat
if not exist musicmind-api (
    echo [PENTING] Anda belum melakukan setup Laravel backend!
    echo Silakan klik dua kali file 'setup_laravel.bat' terlebih dahulu untuk memulai.
    echo.
    pause
    exit /b
)

echo Memulai kedua server secara paralel...
echo.

:: 1. Menjalankan Laravel API di jendela CMD baru
echo [1/2] Menjalankan Laravel API Server (Port 8000) di jendela baru...
start cmd /k "title MusicMind Laravel API Server && echo ====================================== && echo      MUSICMIND LARAVEL API SERVER       && echo ====================================== && echo. && cd musicmind-api && php artisan serve"

:: 2. Menjalankan React Frontend di jendela CMD baru
echo [2/2] Menyiapkan & Menjalankan React Frontend (Port 5173)...
start cmd /k "title MusicMind React Client && echo ====================================== && echo          MUSICMIND REACT CLIENT        && echo ====================================== && echo. && cd client && if not exist node_modules (echo Menginstal dependensi modul... && npm install) && npm run dev"

echo.
echo =======================================================
echo        KEDUA RUNNING DENGAN SUKSES DI JENDELA BARU!      
echo =======================================================
echo.
echo - React Frontend dapat diakses di: http://localhost:5173
echo - Laravel API dapat diakses di:    http://localhost:8000/api/songs/mood/energetic
echo.
echo Halaman browser akan terbuka dan mendeteksi koneksi database 
echo secara otomatis! Selamat menikmati project Anda!
echo.
pause
