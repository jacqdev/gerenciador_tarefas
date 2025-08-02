@echo off
echo Iniciando TaskMaster... 🚀

REM Compilando arquivos Java
javac -d bin src/*.java

REM Executando main (se for Java)
java -cp bin main

REM OU, se estiver usando Node.js:
REM echo Iniciando servidor Node.js...
REM node server.js

pause
