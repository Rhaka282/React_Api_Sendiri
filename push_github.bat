@echo off
title Push MusicMind to GitHub
echo =======================================================
echo          MUSICMIND - PUSH TO GITHUB AUTOMATOR          
echo =======================================================
echo.

:: Memeriksa apakah Git terinstal di sistem
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git tidak ditemukan di komputer Anda!
    echo Silakan unduh dan instal Git terlebih dahulu untuk melanjutkan:
    echo https://git-scm.com/downloads
    echo.
    pause
    exit /b
)

echo Menginisialisasi repositori Git lokal...
if not exist .git (
    git init
    echo Repositori Git lokal berhasil dibuat!
) else (
    echo Repositori Git sudah terinisialisasi sebelumnya.
)
echo.

echo Menambahkan berkas ke staging area...
git add .
echo Berkas berhasil ditambahkan!
echo.

echo Membuat komitmen awal (initial commit)...
git commit -m "Initial Commit: MusicMind Full-Stack Mood Suggestion App"
echo Commit berhasil dibuat!
echo.

echo Mengubah nama branch utama menjadi 'main'...
git branch -M main
echo.

:ask_url
set /p repo_url="Masukkan URL Repositori GitHub Anda (contoh: https://github.com/Rhaka282/React_API_Sendiri.git): "

if "%repo_url%"=="" (
    echo [Peringatan] URL repositori tidak boleh kosong!
    goto ask_url
)

echo.
echo Menghubungkan repositori lokal ke GitHub remote...
:: Menghapus remote lama jika ada untuk menghindari konflik
git remote remove origin >nul 2>nul
git remote add origin %repo_url%
echo Sukses menghubungkan ke remote: %repo_url%
echo.

echo Mengunggah kode Anda ke GitHub (git push)...
echo (Jika belum login, jendela browser/pop-up kredensial GitHub akan muncul untuk autentikasi...)
echo.
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo =======================================================
    echo          KODE BERHASIL DIUNGGAH KE GITHUB!             
    echo =======================================================
    echo.
    echo Selamat! Project Anda sudah terunggah dengan sempurna.
    echo Silakan salin tautan repositori berikut untuk disetorkan
    echo ke spreadsheet kelas Anda:
    echo %repo_url%
    echo.
) else (
    echo.
    echo [ERROR] Gagal melakukan push. Pastikan repositori GitHub Anda masih kosong,
    echo tautan URL sudah benar, dan koneksi internet Anda stabil.
    echo.
)
pause
