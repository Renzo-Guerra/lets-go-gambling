import { Roulete } from "../model/Roulete.mjs";

const gamble = (color) => {
  return Roulete.getInstance().spin().color == color;
}

const formatAmount = (amount) => {
  // 'de-DE' usa puntos para miles y comas para decimales
  return new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

/**
 * Simulador que permite visualizar nuestras chances de ganar o perder 
 * ejerciendo la estrategia "Martingala". 
 * Esta consiste en duplicar la apuesta cada vez que se pierde, con el 
 * objetivo de recuperar todas las pérdidas acumuladas y obtener un 
 * beneficio igual a la apuesta inicial cuando se gana. 
 * El programa seguirá ejecutandose hasta que no obtengamos 
 * "capitalInicial + ganancia" como balance o hasta que el jugador se quede 
 * sin capital necesario para "redoblar" la apuesta anterior. 
 * @param {number} capitalInicial Monto con el cual se empezará la apuesta
 * @param {number} montoDeseado Monto el cual determinará el corte de ejecucion
 * @param {"black" | "red" | "green"} colorApostar 
 */
export const letsGoGambling = (capitalInicial, montoDeseado, colorApostar) => {
  let capital = capitalInicial;
  let cantidadApostar = montoDeseado;
  let cantIteraciones = 0;

  while (capital >= cantidadApostar && capital < (capitalInicial + montoDeseado)) {
    cantIteraciones++;
    // En caso de haber ganado: 
    console.log(`Tirada numero: ${formatAmount(cantIteraciones)}`)
    console.log(`Dinero actual: $${formatAmount(capital)}`)
    console.log(`Cantidad a apostar: $${formatAmount(cantidadApostar)}`)
    if (gamble(colorApostar)) {
      capital += cantidadApostar;
      cantidadApostar = montoDeseado;
      console.log("Ganó!");
    } else {
      capital -= cantidadApostar;
      cantidadApostar += cantidadApostar
      console.log("Perdió!");
    }

    console.log(`\n--------------------\n`);
  }

  console.log(`Se jugó ${cantIteraciones} veces a la ruleta.`);

  if (capital >= (capitalInicial + montoDeseado)) {
    console.log(`El jugador venció el sistema y terminó con $${formatAmount(capital)}.`);
  } else {
    console.log(`La casa siempre gana, el jugador terminó con $${formatAmount(capital)}. Perdió un total de $${formatAmount(capitalInicial - capital)}`);
  }
}

/**
 * Prints the amount of money you will need on x_times consecutive throw, 
 * plus the money you will need in order to make that throw even posible
 * (Compound loss)
 * @param {number} startingAmount the money you want to gain 
 * @param {number} x_times consecutive throw 
 * @returns 
 */
export const checkHowMuchMoneyShouldAtLeastHave = (startingAmount, x_times) => {
  let acum = startingAmount;
  let money = startingAmount;
  for (let i = 1; i < x_times; i++) {
    money *= 2;
    acum += money;
  }
  console.log(`On ${x_times} throw you will need $${money}`)
  console.log(`To get to that throw you will need $${acum}`)
}