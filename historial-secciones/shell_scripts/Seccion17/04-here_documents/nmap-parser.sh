#!/bin/bash

# Este programa parsea los resultados de nmap y construye un documento HTML

TITULO="Resultado NMAP"
FECHA_ACTUAL="$(date)"

TIMESTAMP="Informe generado el $FECHA_ACTUAL por el usuario $USERNAME"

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
