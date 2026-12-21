import { BarChart3, ClipboardList, CreditCard, Home, MessageCircle, MessageSquare, User, ClipboardCheck } from 'lucide-react'
import { useDemo } from '../../state/DemoContext'

export default function BottomNav({ active = 'home', variant = 'requester' }) {
  const d = useDemo()
  const items = variant === 'requester'
    ? [
        { id: 'home', label: 'Beranda', Icon: Home, to: () => d.resetTo('home') },
        { id: 'orders', label: 'Pesanan', Icon: ClipboardList, to: () => d.resetTo('orders'), dot: !!d.activeOrder },
        { id: 'chat', label: 'Chat', Icon: MessageSquare, badge: 2, lock: 'Chat dengan Helper' },
        { id: 'activity', label: 'Aktivitas', Icon: BarChart3, lock: 'Aktivitas' },
        { id: 'profile', label: 'Profil', Icon: User, lock: 'Profil pengguna' },
      ]
    : [
        { id: 'home', label: 'Beranda', Icon: Home, to: () => {} },
        { id: 'tasks', label: 'Tugas', Icon: ClipboardCheck, lock: 'Daftar tugas Helper' },
        { id: 'saldo', label: 'Saldo', Icon: CreditCard, lock: 'Saldo & penarikan' },
        { id: 'msg', label: 'Pesan', Icon: MessageCircle, lock: 'Pesan' },
        { id: 'profile', label: 'Profil', Icon: User, lock: 'Profil Helper' },
      ]
  return (
    <nav className="shrink-0 border-t border-line bg-white px-2 pt-2 pb-5 sm:pb-7 flex justify-between" aria-label="Navigasi utama">
      {items.map(({ id, label, Icon, to, lock, badge, dot }) => {
        const on = id === active
        return (
          <button key={id} onClick={() => (lock ? d.lock(lock) : to())} aria-current={on ? 'page' : undefined}
            className={`relative flex-1 flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold ${on ? 'text-brand' : 'text-slate-400'}`}>
            <span className="relative">
              <Icon size={22} strokeWidth={on ? 2.5 : 2} fill={on && id === 'home' ? 'currentColor' : 'none'} />
              {badge && <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[9px] font-bold grid place-items-center">{badge}</span>}
              {dot && <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-red-500" />}
            </span>
            {label}
          </button>
        )
      })}
    </nav>
  )
}
