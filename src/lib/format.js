export const rupiah = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID')
export const parseRupiah = (s) => parseInt(String(s).replace(/\D/g, ''), 10) || 0
const pad = (n) => String(n).padStart(2, '0')
export const clock = (d) => `${pad(d.getHours())}.${pad(d.getMinutes())}`
export const dateLong = (d) =>
  d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
export const dateTime = (d) => `${dateLong(d)}, ${pad(d.getHours())}:${pad(d.getMinutes())}`
