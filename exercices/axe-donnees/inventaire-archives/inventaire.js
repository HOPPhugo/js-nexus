// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 */
export function addArtifact(inventory, artifact) {
  inventory.push(artifact)
  return inventory
}

/**
 * Retire le dernier artefact de l'inventaire.
 */
export function removeLastArtifact(inventory) {
  return inventory.pop()
}

/**
 * Remplace un artefact à une position donnée.
 */
export function replaceArtifact(inventory, index, artifact) {
  inventory.splice(index, 1, artifact )
  return inventory
}

/**
 * Recherche un artefact par son nom.
 */
export function findArtifact(inventory, name) {
  return inventory.find((element) => element == name)
}

/**
 * Normalise le nom d'un artefact.
 */
export function normalizeArtifactName(name) {
  let liste = ""
 for (let char of name){
  if (char != ' '){
    liste += char;
  }
 }
  return liste.toLowerCase()
}

/**
 * Indique si un code commence par le préfixe des Archives.
 */
export function isArchiveCode(code) {
    return code.startsWith("ARC-")
}
