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

result_parser () {
	for i in xx*; do
		host_ip=$(grep -E 'Nmap scan report' $i | grep -E -o '[0-9]{1,3}\.
		[0-9]{1,3\.[0-9]{1,3}\.[0-9]{1,3}')
		if [ $host_ip]; then
			echo "<tr>"
			echo "<td>$host_ip</td>"
			# Obteniedo puertos abiertos
			puertos_abiertos=$(grep -E -h '^[0-9]{1,5}/(tcp|udp) open' -i | g\
			rep -E -o '^[0-9]{1,5}/(tcp|udp)')
			if [ "$puertos_abiertos" ]; then
				echo "<td>$puertos_abiertos</td>"
			else
				echo "<td>No hay puertos abiertos</td>"
			fi
			echo "<td>None</td>"
			echo "</tr>"
		fi
	done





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
		<table>
			<tr>
				<th>HOST IP</th>
				<th>Puertos abiertos</th>
				<th>Servicios</th>
			</tr>
			$(result_parser)
		</table>
		</body>
	<hmtl>
EOF
}

test_func 
echo $variable1

if [ $(find salida_nmap.raw -mmin -30) ]; then
	while true; do
		read -p "Existe salida_nmap.raw con antiguedad a menor de 30 minutos.
		Sobreescribir [y/n]: "
		if [ $REPLY = y ]; then
			# Generamos el reporte raw con nmap
			nmap_exec "192.168.1.102" "salida_nmap.raw"
			# Dividimos el fichero por lineas vacias
			echo "[INFO] Dividiendo el fichero salida_nmap.raw..."
			csplit salida_nmap.raw '/^$/' {*} > /dev/null
			echo "[OK] Fichero salida_nmap.raw dividido en los siguientes ficheros:
			$(ls xx*)"
			break
		elif [$REPLY = no]; then
			echo "[INFO] Utilizando el fichero salida_nmap.raw existente."
			break
		fi
	done
else
	# Generamos el reporte raw con nmap
	nmap_exec "192.168.1.102" "salida_nmap.raw"
	# Dividimos el fichero por lineas vacias
	echo "[INFO] Dividiendo el fichero salida_nmap.raw..."
	csplit salida_nmap.raw '/^$/' {*} > /dev/null
	echo "[OK] Fichero salida_nmap.raw dividido en los siguientes ficheros:
	$(ls xx*)"
fi

# Generamos el reporte con los resultados de namp en HTML
echo "[INFO] Generando reporte html..."
generar_html > resultados_nmap.html
echo "[OK] Reporte resultados_nmap.html generado correctamente!"
