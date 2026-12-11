// @ts-check

export const UNIVERSITIES = [
  "Académie Babbage",
  "Institut Lovelace",
  "Université Hopper",
  "École Dijkstra",
  "Collège Von Neumann",
];

export const MASTER_REQUIRED = ["Institut Lovelace", "École Dijkstra"];

/**
 * @param {string} university - Le nom de l'université.
 * @return {boolean} 'true' : university fait partie de la liste des universiés reconnues, sinon 'false'.
 */
export function isKnownUniversity(university) {
  for (let uni of UNIVERSITIES) {
    if (uni === university) return true;
  }
  return false;
}

/**
 * @param {string} title - Le titre de graduation.
 * @returns {Int32Array} 1 : Le titre est bachelor | 2 : Le titre est Master | 0 : Autre.
 */
export function titleLevel(title) {
  switch (title) {
    case "Bachelor":
      return 1;
    case "Master":
      return 2;
    default:
      return 0;
  }
}

/**
 * @param {string} title - Le titre de graduation.
 * @return {boolean} La fonction retourne true si university figure dans la liste des université qui require un master.
 */
export function requiresMaster(university) {
  return MASTER_REQUIRED.find((element) => element === university)
    ? true
    : false;
}

/**
 * @param {string} university - Le nom de l'université.
 * @param {string} title - Le titre de graduation.
 * @return {boolean} 'true' si un visiteurs est digne de confience ce qui entend toutes ces conditions : 
 * son université est reconnue ;
 * son titre est au moins un Bachelor ;
 * si son université exige un Master, son titre est un Master.
 * Sinon 'false';
 */
export function isTrusted(university, title) {
  return ((isKnownUniversity(university) && !requiresMaster(university) && titleLevel(title) != 0) || (requiresMaster(university) && titleLevel(title) == 2 )) 
  }

/**
 * @param {string} university - Le nom de l'université.
 * @param {string} title - Le titre de graduation.
 * @returns {string} - "Université inconnue" si l'université ne fait pas partie de la liste des universitées connues.
 * - "Titre inconnue" si le titre ne fait pas parti de la liste des titres connus.
 * - "Master requis" si l'université fait parti de la liste des universités nécessecitant d'un master mais que le titre n'est pas master.
 */
export function welcomeMessage(university, title) {
  if (isKnownUniversity(university) === false)
    return "Université inconnue"
  else if (titleLevel(title) === 0)
    return "Titre inconnu"
  else if ((requiresMaster(university) && titleLevel(title) === 1 )){
    return "Master requis"
  }
  return "Bienvenue dans la Citadelle"

}

/**
 * @param {Array} universities - Une liste / tableau d'universités.
 * @param {Array} titles - Une liste / tableau de titres.
 * @return {boolean} true si tous les visiteurs sont dignes de confiance, sinon false.
 */
export function allTrusted(universities, titles) {
  for (let i = 0; i < universities.length; i++){
    if (!isTrusted(universities[i], titles[i]))
      return false;
  }
  return true;
}
