// @ts-check

/**
 * @param {*} callback - Fonction appelée après que le "delay" sois écoulé.
 * @param {Int32Array} delay - Délai en ms avant appelle du callback.
 * Exécute un callback après un délai.
 */
export function runLater(callback, delay) {
  setTimeout(callback, delay);
}

/**
 * @param {Int32Array} message -  le message qui sera délayé.
 * @param {Int32Array} delay - Délai en ms avant envoie du message.
 * @param {*} callback - Fonction appelée après que le "delay" sois écoulé.
 * Transmet un message à un callback après un délai.
 */
export function sendSignal(message, delay, callback) {
  setTimeout(() => callback(message), delay);
}

/**
 * @param {Int32Array} value - valeure qui sera doublée
 * @param {Int32Array} delay - Délai en ms avant l'envoie de la valeure doublée.
 * @param {*} callback - Fonction appelée après que le "delay" sois écoulé.
 * Double une valeur puis la transmet à un callback après un délai.
 */
export function doubleLater(value, delay, callback) {
  setTimeout(() => callback(value * 2), delay);
}

/**
 * @param {string} name - Le nom de la chose qui est prête.
 * @param {Int32Array} delay - Délai en ms avant l'envoie du message reconstruit.
 * @param {*} callback - Fonction appelée après que le "delay" sois écoulé.
 * Construit un statut puis le transmet après un délai.
 */
export function delayedStatus(name, delay, callback) {
  setTimeout(() => callback(name + " prêt"), delay);
}
