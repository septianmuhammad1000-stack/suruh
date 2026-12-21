import { ChevronRight, Eye, Zap, Inbox, History, CreditCard, LineChart, Rocket } from 'lucide-react'
import { useDemo } from '../state/DemoContext'
import { Logo } from '../components/ui/Kit'
import { Avatar } from '../components/ui/Illustrations'
import { RoleChip } from './Home'
import BottomNav from '../components/ui/BottomNav'

export default function HelperHome() {
  const d = useDemo()
  const items = [[Inbox, 'Tugas Tersedia', 12], [History, 'Riwayat Tugas'], [CreditCard, 'Saldo & Penarikan'], [LineChart, 'Performa Saya']]
  return (
    <div className="h-full flex flex-col bg-white anim-screen">
      <div className="flex-1 min-h-0 overflow-y-auto app-scroll px-5 pt-4 sm:pt-[56px] pb-4">
        <header className="flex items-center gap-3"><Logo className="h-8" /><span className="ml-auto text-[10px] font-bold bg-amber-100 text-amber-800 rounded-full px-2.5 py-1">PREVIEW · BELUM AKTIF</span></header>
        <div className="mt-4 flex items-center gap-3">
          <Avatar size={46} online />
          <div className="flex-1"><p className="font-extrabold text-[16px] leading-tight">Halo, Rafi A. 👋</p><p className="text-[12.5px] text-muted">Mitra/Helper</p></div>
          <RoleChip role="helper" />
        </div>
        <div className="mt-4 rounded-[20px] border border-line overflow-hidden shadow-sm">
          <div className="m-1.5 rounded-2xl p-4 text-white" style={{ background: 'linear-gradient(100deg,#1d4fd8,#2f6df0)' }}>
            <div className="flex justify-between text-[12.5px] text-white/85"><span>Penghasilan Saya</span><Eye size={18} /></div>
            <p className="text-[26px] font-extrabold mt-1">Rp 325.000</p>
          </div>
          <div className="grid grid-cols-3 text-center py-3 text-[11px] text-muted">
            <div><p>Tugas Selesai</p><b className="text-[20px] text-ink">42</b></div>
            <div className="border-x border-line"><p>Rating</p><b className="text-[20px] text-ink">★ 4.9</b></div>
            <div><p>Tingkat Penerimaan</p><b className="text-[20px] text-ink">98%</b></div>
          </div>
        </div>
        <div className="mt-4 rounded-[20px] border border-line divide-y divide-line">
          {items.map(([I, l, b]) => (
            <button key={l} onClick={() => d.lock(`Helper: ${l}`)} className="w-full flex items-center gap-3 px-4 py-3.5 text-left">
              <I size={20} className="text-brand" /><span className="flex-1 font-semibold text-[14px]">{l}</span>
              {b && <span className="bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 grid place-items-center">{b}</span>}
              <ChevronRight size={16} className="text-slate-400" />
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-brand-soft p-3.5 flex items-center gap-3 text-[13px] font-semibold"><span className="w-10 h-10 rounded-xl bg-brand text-white grid place-items-center"><Zap size={18} /></span>Selesaikan lebih banyak tugas, tingkatkan penghasilanmu! <Rocket size={16} className="shrink-0" /></div>
        <p className="mt-3 text-[11.5px] text-muted text-center">Tampilan Helper hanya preview. Fitur Helper akan tersedia pada pengembangan SURUH selanjutnya.</p>
      </div>
      <BottomNav variant="helper" />
    </div>
  )
}
