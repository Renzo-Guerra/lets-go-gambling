# LETS GO GAMBLING
Simulador que permite visualizar nuestras chances de ganar o perder ejerciendo la estrategia _"Martingala"_. La estrategia Martingala en la ruleta es un sistema de apuestas progresivo que consiste en duplicar la apuesta cada vez que se pierde, con el objetivo de recuperar todas las pérdidas acumuladas y obtener un beneficio igual a la apuesta inicial cuando se gana.

## Variables de entorno
* CAPITAL_INICIAL -> Monto con el cual se empieza
* MONTO_DESEADO -> Ganancia que se debe obtener para que el programa deje de ejecutarse
* COLOR_APOSTAR -> "red" | "black" | "green"

## Ejecutar programa
Con Docker:
```shell
docker run --rm -v "$(pwd):/app" -w /app node:20-alpine sh -c "npm run dev"
``` 
Con Node:
```shell
  
  npm run dev
``` 