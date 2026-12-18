// @ts-check

/**
 * @param {Array<Int32Array>} fragments - tout les fragments à additioner.
 * @returns {Number} Retourne la somme des fragments.
 * Additionne un nombre variable de fragments d'énergie.
 */
export function sumFragments(...fragments) {
  let sum = 0;
  for (const fragment of fragments) {
    sum += fragment;
  }
  return sum;
}

/**
 * @param {Array<Int32Array>} fragments - tout les fragments à compter.
 * @returns {Number} Retourne le nombre de fragments totaux.
 * Compte le nombre de fragments reçus.
 */
export function countFragments(...fragments) {
  return fragments.length;
}

/**
 * @param {Array<Int32Array>} fragments - tout les fragments à utiliser pour la moyenne.
 * @returns {Number} Retourne la moyenne des fragments.
 * Calcule la moyenne des fragments reçus.
 */
export function averageFragments(...fragments) {
  return sumFragments(...fragments) / countFragments(...fragments);
}

/**
 * @param {Int32Array} base - La base dont les fragments vont être additionné.
 * @param {Array<Int32Array>} fragments - Tout les fragments qui vont être additionné en plus de la base.
 * @returns {Number} Retourner l'addition de tout les fragments en plus de la base.
 * Ajoute la somme des fragments à une valeur de base.
 */
export function totalWithBase(base, ...fragments) {
  return sumFragments(base, ...fragments);
}

/**
 * @param {String} name - Le nom du libellé.
 * @param {Array<Int32Array>} values - Toutes les valeurs qui vont être comptée.
 * @returns {String} Retourne un libellé construit du nom : le compte.
 * Construit un libellé indiquant le nombre de valeurs.
 */
export function formulaLabel(name, ...values) {
  return `${name} : ${values.length} valeurs`;
}

/**
 * @param {String} name - Le nom du libellé.
 * @param {Array<Int32Array>} values - Toutes les valeurs qui vont être comptée.
 * @returns {String} Retourne un résumé construit du nom = le compte.
 * Prépare un résumé contenant la somme des valeurs.
 */
export function prepareMixture(name, ...values) {
  let total = sumFragments(...values);
  return `${name} = ${total}`;
}
