type Connection = EventTarget & { saveData?: boolean };
function connection() {
  return (navigator as Navigator & { connection?: Connection }).connection;
}
export function prefersStillArtwork() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection()?.saveData);
}
export function watchMediaPreferences(update: () => void) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const network = connection();
  motion.addEventListener('change', update);
  network?.addEventListener('change', update);
  return () => {
    motion.removeEventListener('change', update);
    network?.removeEventListener('change', update);
  };
}
