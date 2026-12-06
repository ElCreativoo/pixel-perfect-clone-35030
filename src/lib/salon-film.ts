// The salon film plays in full; the browser's native loop restarts it.
export const SALON_FILM_LOOP_END = 45;

export function shouldRestartSalonFilm(currentTime: number, loopEnd: number = SALON_FILM_LOOP_END) {
  return currentTime >= loopEnd;
}
