#!/bin/bash

# for i in 1 2 3 4; do
# for i in {1..20}; do
# for i in {a..z}; do
# for i in /var/log/*.log; do
# for i in $(find /usr/bin -name '*zip'); do	
# 	echo "Esta iteracion actuara sobre el fichero: $i"
# done

for(( i=0; i <= 6; i=i+2 )); do
	echo "Esta es la iteracion: $i"
done
