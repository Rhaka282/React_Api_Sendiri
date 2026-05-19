@echo off
title MusicMind LocalTunnel Online Generator
echo =======================================================
echo        MUSICMIND - INSTANT ONLINE API TUNNEL           
echo =======================================================
echo.
echo Alat ini akan meng-onlinekan API Laravel lokal Anda 
echo secara INSTAN ke internet menggunakan LocalTunnel.
echo (Gratis, tanpa buat akun, dan tanpa unduh aplikasi tambahan!)
echo.
echo -------------------------------------------------------
echo LANGKAH PENGGUNAAN:
echo 1. Pastikan server Laravel Anda sedang berjalan (php artisan serve).
echo 2. Tunggu proses koneksi di bawah ini selesai.
echo 3. Salin URL publik (.loca.lt) yang diberikan di bawah.
echo 4. Masukkan URL tersebut ke variabel API_BASE_URL di 
echo    file 'client/src/App.tsx' Anda (tambahkan /api di akhir).
echo    (Contoh: https://nama-unik.loca.lt/api)
echo 5. Biarkan jendela terminal ini tetap terbuka selama digunakan!
echo -------------------------------------------------------
echo.
echo Menghubungkan port 8000 ke internet...
echo.
call npx localtunnel --port 8000
echo.
pause
