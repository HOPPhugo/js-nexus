// @ts-check

/**
 * Exécute un callback après un délai.
 */
export function runLater(callback, delay) {
  setTimeout(callback, delay);
}

/**
 * @param message le message 
 * Transmet un message à un callback après un délai.
 */
export function sendSignal(message, delay, callback) {
  setTimeout(() => callback(message), delay);
}

/**
 * @param value valeure qui sera doublée
 * @param delay Le delay avant l'envoie de la valeure doublée.
 * @param callback Foncion qui sera appellé à la fin du Timeout.
 * Double une valeur puis la transmet à un callback après un délai.
 */
export function doubleLater(value, delay, callback) {
  setTimeout(() => callback(value * 2), delay);
}

/**
 * @param name Le nom de la chose qui est prête
 * @param delay Le delay avant l'envoie du statut reconstruit
 * @param callback Foncion qui sera appellé à la fin du Timeout.
 * Construit un statut puis le transmet après un délai.
 */
export function delayedStatus(name, delay, callback) {
  setTimeout(() => callback(name + " prêt"), delay);
}
