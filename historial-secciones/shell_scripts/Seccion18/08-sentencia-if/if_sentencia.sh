#!/bin/bash

test_fun () {
	return 0
}

# if test_fun; then
# 	echo "Aqui va el codigo que se ejecuta cuando la condicion es true"
# else
# 	echo "Aqui va el codigo que se ejecuta cuando la condicion es false"
# fi

variable1=10

# if test $variable1 = "Cadenatexto"; then
# -le => menos o igual
if [ $variable1 -le 5 ]; then
	echo "Aqui va el codig o que se ejecuta cuando la condicion es true"
elif [ 5 -le 10 ]; then
	echo "Esto seria la segunda condicion de la estructura"
else
	echo "Aqui va el codigo que se ejecuta cuando la condicion es false"
fi
