#!/bin/bash

# var=4

# echo "Esta linea se encuentra antes del bucle"

# while [ $var -lt 10 ]; do
# 	break
# 	echo "El valor de la variable es: $var"
# 	var=$((var + 1))
# done

# echo "Esta linea se encuentra despues del bucle"

while true; do
	clear
	cat <<EOF
Por favor, selecciones una opcion:
	1. opcion a
	2. opcion b
	3. opcion c
	4. salir
EOF
	read -p "Introduce la opcion [0-3]: "

	if [ $REPLY = 4]; then
		break
	else
		echo "Evaluamos el resto de opciones para hacer algo"
	fi
done