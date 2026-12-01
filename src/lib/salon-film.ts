export const SALON_FILM_LOOP_END = 27;

export function shouldRestartSalonFilm(currentTime: number) {
  return currentTime >= SALON_FILM_LOOP_END;
}
