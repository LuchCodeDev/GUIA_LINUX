#!/bin/bash

ftp -n <<EOF
open # Aqui va una IP
USER # Aqui van el nombre de usuario de la maquina remota 
EOF
