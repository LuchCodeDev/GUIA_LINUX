#!/bin/bash

# Este programa parsea los resultados de nmap y construye un documento HTML

TITULO="Resultado NMAP"
FECHA_ACTUAL="$(date)"

TIMESTAMP="Informe generado el $FECHA_ACTUAL por el usuario $USERNAME"

variable1="Esta variable se encuentra fuera de la funcion"

test_func () {
	local variable1="Esta variable se encuentra dentro de la funcion"
	echo $variable1
	return
}

nmap_exec () {
	echo "[INFO] Ejecutando nmap en la subred $1, por favor espere unos segundos..."
	sudo nmap -sV $1 > $2
	echo "[OK] Fichero $2 generado correctamente!"
	
	# exit 2
	return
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

test_func 
echo $variable1

if [ $(find salida_nmap.raw -mmin -30) ]; then
	echo "El fichero existe y tiene una antiguedad de 30 min."
else
	# Generamos el reporte raw con nmap
	nmap_exec "192.168.1.102" "salida_nmap.raw"
fi

# Generamos el reporte con los resultados de namp en HTML
echo "[INFO] Generando reporte html..."
generar_html > resultados_nmap.html
echo "[OK] Reporte resultados_nmap.html generado correctamente!"
