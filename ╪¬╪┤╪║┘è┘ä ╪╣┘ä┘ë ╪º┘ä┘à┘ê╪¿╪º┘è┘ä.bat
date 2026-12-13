@echo off
chcp 65001 >nul
echo ============================================
echo   QuadraMind ELSEWEDY AI
echo   افتح الرابط اللي مكتوب جنب Network من الموبايل
echo   (لازم الموبايل والابتوب على نفس الواي فاي)
echo ============================================
if not exist node_modules call npm install
call npm run dev
pause
