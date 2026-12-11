// @ts-check

export const MAX_DRONES_PER_CORRIDOR = 5;

/**
 * Valide une altitude autorisée.
 */
export function validateAltitude(altitude) {
  if (altitude === 50 || altitude === 100  || altitude === 150)
    return altitude
  throw new Error(`Altitude interdite : ${altitude} m`)
}

/**
 * Compte les drones présents à une altitude.
 */
export function countAtAltitude(altitudes, altitude) {
  let numberOfFly = 0;
  for (let drone of altitudes){
    numberOfFly = (drone === altitude) ? numberOfFly += 1 : numberOfFly
  }
  return numberOfFly
}

/**
 * Vérifie qu'un couloir ne dépasse pas sa capacité.
 */
export function checkCorridor(altitudes, altitude) {
  
  let numberOfFly = 0;
  for (let drone of altitudes){
     numberOfFly += (drone === altitude) ? 1 : 0 
  }
  if (numberOfFly > MAX_DRONES_PER_CORRIDOR)
    throw new Error(`Collision à ${altitude} m`)
  return numberOfFly
}

/**
 * Vérifie les altitudes et la capacité de tous les couloirs.
 */
export function checkAirspace(altitudes) {
  for (let altitude of altitudes){
    if (validateAltitude(altitude) != altitude){
      return "non2"
    }
      
  }
  if (checkCorridor(altitudes, 50) >= 0 && checkCorridor(altitudes, 100) >= 0 && checkCorridor(altitudes, 150) >= 0){
    return "Espace aérien sûr";}
  return "non"
}

/**
 * Produit un rapport sans propager les erreurs de validation.
 */
export function airspaceReport(altitudes) {
  try {
    return checkAirspace(altitudes);
  }
  catch ({name, message}){
    return `Alerte : ${message}`
  }
}
