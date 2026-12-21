import { ShoppingCart, Package, Bike, FileText, Handshake } from 'lucide-react'

export const CATEGORY_STYLE = {
  beli: { Icon: ShoppingCart, fg: '#2563eb', bg: '#eef4ff' },
  ambil: { Icon: Package, fg: '#f59e0b', bg: '#fff6e5' },
  antar: { Icon: Bike, fg: '#0ea5e9', bg: '#eaf6ff' },
  urus: { Icon: FileText, fg: '#4f46e5', bg: '#eef0ff' },
  bantu: { Icon: Handshake, fg: '#059669', bg: '#e6faf0' },
}

export function CategoryIcon({ id, size = 22, box = 52, radius = 16 }) {
  const { Icon, fg, bg } = CATEGORY_STYLE[id]
  return (
    <span className="grid place-items-center shrink-0" style={{ width: box, height: box, borderRadius: radius, background: bg, color: fg }}>
      <Icon size={size} strokeWidth={2} />
    </span>
  )
}
