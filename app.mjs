import { Roulete } from "./model/Roulete.mjs";
import { letsGoGambling, checkHowMuchMoneyShouldAtLeastHave } from "./utils/methods.mjs";

const capitalInicial = Number(process.env.CAPITAL_INICIAL);
const montoDeseado = Number(process.env.MONTO_DESEADO);
const colorApostar = process.env.COLOR_APOSTAR;

// checkHowMuchMoneyShouldAtLeastHave(10000, 9);
letsGoGambling(capitalInicial, montoDeseado, colorApostar);