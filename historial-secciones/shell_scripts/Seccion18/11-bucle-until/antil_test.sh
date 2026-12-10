#!/bin/bash
 
var=4

until [ $var -lt 1 ]; do
	echo "El valor de lavariable es: $var"
	var=$((var - 1))
done
