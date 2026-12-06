export const SALON_FILM_LOOP_END = 24;
export const CONTACT_FILM_LOOP_END = 19;

export function shouldRestartSalonFilm(currentTime: number, loopEnd: number = SALON_FILM_LOOP_END) {
  return currentTime >= loopEnd;
}
