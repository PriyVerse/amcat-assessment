export function formatTimer(totalSeconds) {
  const m = Math.max(0, Math.floor(totalSeconds / 60))
  const s = Math.max(0, totalSeconds % 60)
  return `${String(m).padStart(2, '0')} : ${String(s).padStart(2, '0')}`
}
