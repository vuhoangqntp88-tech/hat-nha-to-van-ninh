@echo off
rem Bam dup vao file nay de mo web khi khong co Internet (chay tu USB / o dia).
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0Mo-web.ps1"
