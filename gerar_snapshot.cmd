@echo off
title Snapshot do Projeto

set ROOT=%cd%

echo ============================================
echo GERANDO SNAPSHOT DO PROJETO
echo ============================================

if exist snapshot rmdir S Q snapshot
mkdir snapshot

echo.
echo === Estrutura ===
tree F  snapshot01_ESTRUTURA.txt

echo.
echo === Lista de arquivos ===
dir S B  snapshot02_ARQUIVOS.txt

echo.
echo === package.json ===
copy package.json snapshotpackage.json

echo.
echo === vite.config.ts ===
copy vite.config.ts snapshotvite.config.ts

echo.
echo === tsconfig.json ===
copy tsconfig.json snapshottsconfig.json

echo.
echo === bunfig.toml ===
copy bunfig.toml snapshotbunfig.toml

echo.
echo === eslint.config.js ===
copy eslint.config.js snapshoteslint.config.js

echo.
echo === components.json ===
copy components.json snapshotcomponents.json

echo.
echo === Copiando SRC ===
xcopy src snapshotsrc E I Y

echo.
echo === Copiando PUBLIC ===
xcopy public snapshotpublic E I Y

echo.
echo === Copiando .lovable ===
xcopy .lovable snapshot.lovable E I Y

echo.
echo ============================================
echo SNAPSHOT FINALIZADO
echo ============================================

pause