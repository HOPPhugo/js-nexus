// @ts-check

export const MAX_DRONES_PER_CORRIDOR = 5;

/**
 * @param {Number} altitude - l'altitude qui doit être vérifiée
 * @returns {Number} Retourne l'altitude si elle est validée, sinon renvoie une erreur.
 * Valide une altitude autorisée.
 */
export function validateAltitude(altitude) {
  switch (altitude) {
    case 50:
      return altitude;
    case 100:
      return altitude;
    case 150:
      return altitude;
  }
  if (altitude === 50 || altitude === 100 || altitude === 150) return altitude;
  throw new Error(`Altitude interdite : ${altitude} m`);
}

/**
 * @param {Array<Number>} altitudes - Une liste d'altitude qui est vérifiée.
 * @param {Number} altitude - altitude voulue à être la référence.
 * @returns {Number} Retourne le nombre de drones présent à l'altitude donée.
 * Compte les drones présents à une altitude.
 */
export function countAtAltitude(altitudes, altitude) {
  let numberOfFly = 0;
  for (const drone of altitudes) {
    numberOfFly += drone === altitude ? 1 : 0;
  }
  return numberOfFly;
}

/**
 * @param {Array<Number>} altitudes - Toutes les altitudes à vérifier.
 * @param {Number} altitude - l'altitude du couloir à vérifier.
 * @returns {Number} Retourne le nombre de drone dans un couloir si tout est bon, sinon renvoie une erreur.
 * Vérifie qu'un couloir ne dépasse pas sa capacité.
 */
export function checkCorridor(altitudes, altitude) {
  let numberOfFly = 0;
  for (let drone of altitudes) {
    numberOfFly += drone === altitude ? 1 : 0;
  }
  if (numberOfFly > MAX_DRONES_PER_CORRIDOR) {
    throw new Error(`Collision à ${altitude} m`);
  }
  return numberOfFly;
}

/**
 * @param {Array<Number>} altitudes - vérifie que les altitudes et couloirs soient validé.
 * @returns {String} Retourne un message si tout bon, sinon renvoie l'erreur plus loin.
 * Vérifie les altitudes et la capacité de tous les couloirs.
 */
export function checkAirspace(altitudes) {
  for (let altitude of altitudes) {
    validateAltitude(altitude);
  }
  checkCorridor(altitudes, 50);
  checkCorridor(altitudes, 100);
  checkCorridor(altitudes, 150);
  return "Espace aérien sûr";
}

/**
 * @param {Array<Number>} altitudes - les altitudes à vérifier.
 * @returns {String} Retourne le message d'alerte si il y en a un.
 * Produit un rapport sans propager les erreurs de validation.
 */
export function airspaceReport(altitudes) {
  try {
    return checkAirspace(altitudes);
  } catch ({ message }) {
    return `Alerte : ${message}`;
  }
}
