// @ts-check

export const DESCENT_SPEED = -10;
export const MAX_WIND = 3;

/**
 * Calcule la vitesse verticale en tenant compte du vent.
 */
export function verticalSpeed(wind) {
  return wind + DESCENT_SPEED;
}

/**
 * Calcule l'altitude suivante du drone.
 */
export function nextAltitude(altitude, wind) {
  altitude += verticalSpeed(wind);
  return altitude > 0 ? altitude : 0;
}

/**
 * Génère une valeur aléatoire de vent.
 */
export function randomWind() {
  return Math.random() * MAX_WIND;
}

/**
 * Simule un atterrissage et compte sa durée.
 */
export function landingDuration(startAltitude) {
  let wind = randomWind();
  let seconde = 1;
  while (nextAltitude(startAltitude, wind) > 0) {
    startAltitude = nextAltitude(startAltitude, wind);
    seconde++;
    wind = randomWind();
  }
  return seconde > 1 ? seconde++ : 0;
}

/**
 * Indique si le drone atterrit avant l'épuisement de sa batterie.
 */
export function hasGracefullyLanded(startAltitude, battery) {
  let wind = randomWind();
  battery--;
  while (nextAltitude(startAltitude, wind) != 0 && battery != 0) {
    startAltitude = nextAltitude(startAltitude, wind);
    battery--;
    wind = randomWind();
    if (startAltitude === 0) break;
  }
  if (battery > 0) {
    return true;
  } else {
    return !(nextAltitude(startAltitude, wind) > 0);
  }
}
