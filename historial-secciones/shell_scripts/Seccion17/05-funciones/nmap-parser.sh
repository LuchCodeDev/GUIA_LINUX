#!/bin/bash

# Este programa parsea los resultados de nmap y construye un documento HTML

TITULO="Resultado NMAP"
FECHA_ACTUAL="$(date)"

TIMESTAMP="Informe generado el $FECHA_ACTUAL por el usuario $USERNAME"

# function mifuncion {
# 	echo "Esta es mi funcion de pruebas"
# 	return 
# }

# mifuncion2 () {
# 	echo "Esta es mi funcion2 de pruebas"
# 	return
# }

#  mifuncion
#  mifuncion2

# echo "Este es el resultado de mi funcion: $(mifuncion)"

nmap_exec () {
	echo "[INFO] Ejecutando nmap, por favor espere unos segundos..."
	# nmap -sV aqui va la IP de la maquina remota > salida.raw
	# ejemplo: nmap -sV 192.168.1.172/24 > salida.raw
	echo "[OK] Fichero salida.raw generado correctamente!"
}

generar_html () {
cat <<EOF
	<html>
		<head>
			<title>$TITULO</title>
		</head>
		<body>
			<h1>$TITULO</h1>
			<p1>$TIMESTAMP</p1>
		</body>
	<hmtl>
EOF
}

# Generamos el reporte raw con nmap
nmap_exec

# Generamos el reporte con los resultados de namp en HTML
echo "[INFO] Generando reporte html..."
generar_html > resultados_nmap.html
echo "[OK] Reporte resultados_nmap.html generado correctamente!"
