@echo off
setlocal EnableDelayedExpansion

if exist snapshot\CODIGO_COMPLETO.md del snapshot\CODIGO_COMPLETO.md

echo # Código completo do projeto > snapshot\CODIGO_COMPLETO.md
echo.>> snapshot\CODIGO_COMPLETO.md

for /R %%f in (*.ts *.tsx *.js *.jsx *.json *.css *.html *.md) do (

    echo ## %%~pnxf>>snapshot\CODIGO_COMPLETO.md
    echo ```>>snapshot\CODIGO_COMPLETO.md

    type "%%f">>snapshot\CODIGO_COMPLETO.md

    echo.>>snapshot\CODIGO_COMPLETO.md
    echo ```>>snapshot\CODIGO_COMPLETO.md
    echo.>>snapshot\CODIGO_COMPLETO.md

)

echo Exportação concluída.
pause