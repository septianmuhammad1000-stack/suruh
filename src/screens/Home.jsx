import { Bell, ChevronDown, ChevronRight, Search, ShieldCheck, Check, Plus, ArrowRight, User, Star } from 'lucide-react'
import { useState } from 'react'
import { useDemo } from '../state/DemoContext'
import { CATEGORIES, HELPERS, STEPS, USER } from '../data/mock'
import { Logo, Sheet, Button } from '../components/ui/Kit'
import { CategoryIcon } from '../components/ui/Icons'
import { Avatar } from '../components/ui/Illustrations'
import BottomNav from '../components/ui/BottomNav'

export const statusLabel = (o) => (o.status === 'searching' ? 'Mencari Helper' : o.status === 'cancelled' ? 'Dibatalkan' : o.status === 'completed' ? 'Selesai' : STEPS[o.stage].label)

export function RoleChip({ role }) {
  const [open, setOpen] = useState(false)
  const d = useDemo()
  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Ganti peran"
        className="border border-brand-line bg-brand-soft/60 rounded-full pl-3 pr-2.5 py-1.5 text-left flex items-center gap-1.5 hover:bg-brand-soft">
        <span className="leading-none"><span className="block text-[9px] text-muted font-semibold mb-0.5">Peran:</span><span className="block text-[12.5px] font-bold text-brand">{role === 'requester' ? 'Requester' : 'Mitra/Helper'}</span></span>
        <ChevronDown size={14} className="text-brand" />
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Pilih peran">
        {[['requester', 'Requester', 'Membuat permintaan bantuan', true], ['helper', 'Mitra / Helper', 'Preview tampilan Helper (belum interaktif)', false]].map(([id, n, s, act]) => (
          <button key={id} onClick={() => { setOpen(false); id === 'requester' ? d.resetTo('home') : d.resetTo('helperHome'); d.setRole(id) }}
            className={`w-full text-left flex items-center gap-3 p-3 mb-2 rounded-2xl border ${role === id ? 'border-brand bg-brand-soft' : 'border-line'}`}>
            <span className="flex-1"><b className="block text-[14px]">{n}</b><span className="text-[12px] text-muted">{s}</span></span>
            {role === id && <Check size={18} className="text-brand" />}
            {!act && role !== id && <span className="text-[10px] font-bold text-amber-700 bg-amber-100 rounded-full px-2 py-0.5">Preview</span>}
          </button>
        ))}
      </Sheet>
    </>
  )
}

export default function Home() {
  const d = useDemo()
  const o = d.activeOrder
  return (
    <div className="h-full flex flex-col bg-white anim-screen">
      <div className="flex-1 min-h-0 overflow-y-auto app-scroll px-5 pt-4 sm:pt-[56px] pb-4">
        <header className="flex items-center gap-3">
          <button aria-label="Profil" onClick={() => d.lock('Profil pengguna')} className="w-10 h-10 rounded-full bg-brand text-white grid place-items-center shadow"><User size={20} /></button>
          <Logo className="h-8" />
          <button aria-label="Notifikasi" onClick={() => d.lock('Notifikasi')} className="ml-auto relative p-1.5"><Bell size={22} /><span className="absolute top-1 right-1.5 w-2 h-2 rounded-full bg-red-500" /></button>
        </header>
        <div className="mt-4 flex items-center gap-3">
          <Avatar size={46} />
          <div className="flex-1 min-w-0"><p className="font-extrabold text-[16px] leading-tight">Halo, {USER.name}! 👋</p><p className="text-[12.5px] text-muted">Mau SURUH apa hari ini?</p></div>
          <RoleChip role="requester" />
        </div>
        <button onClick={() => d.lock('Pencarian layanan, tugas, dan Helper')} className="mt-4 w-full h-11 rounded-2xl border border-line bg-slate-50 px-4 flex items-center gap-2.5 text-[13px] text-slate-400">
          <Search size={18} /> Cari layanan, tugas, atau Helper...
        </button>
        <button onClick={() => d.go('buat')} data-testid="buat-suruh"
          className="mt-4 w-full rounded-[20px] p-4 flex items-center gap-3.5 text-left text-white shadow-[0_14px_26px_-12px_rgba(37,99,235,.8)] active:scale-[.99] transition"
          style={{ background: 'linear-gradient(100deg,#0b57e3,#2f7bff)' }}>
          <span className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 grid place-items-center"><Plus size={26} /></span>
          <span className="flex-1"><b className="block text-[17px]">Buat SURUH</b><span className="text-[12px] text-white/85">Buat permintaan bantuan dengan cepat</span></span>
          <ArrowRight size={20} />
        </button>
        <div className="mt-4 flex justify-between">
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => (c.active ? d.go('buat') : d.lock(`SURUH ${c.label}`))} className="flex flex-col items-center gap-1.5 w-[58px]">
              <CategoryIcon id={c.id} box={54} />
              <span className="text-[12px] font-semibold">{c.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between"><h2 className="font-extrabold text-[15px]">Tugas Berjalan</h2><button onClick={() => d.resetTo('orders')} className="text-[12.5px] font-bold text-brand">Lihat Semua</button></div>
        {o ? (
          <button onClick={() => (o.status === 'searching' ? d.go('searching', { id: o.id }) : d.go('tracking', { id: o.id }))} data-testid="active-order"
            className="mt-2.5 w-full flex items-center gap-3 p-3 rounded-[18px] border border-brand-line bg-brand-soft/50 text-left">
            <CategoryIcon id="beli" box={46} />
            <span className="flex-1 min-w-0"><b className="block text-[14px] truncate">Beli – {o.itemName}</b><span className="inline-block mt-1 text-[11px] font-bold text-brand bg-white border border-brand-line rounded-md px-2 py-0.5">{statusLabel(o)}</span></span>
            <ChevronRight size={18} className="text-slate-400" />
          </button>
        ) : (
          <button onClick={() => d.lock('Contoh tugas berjalan (tampilan contoh)')} className="mt-2.5 w-full flex items-center gap-3 p-3 rounded-[18px] border border-line text-left">
            <CategoryIcon id="ambil" box={46} />
            <span className="flex-1"><b className="block text-[14px]">Ambil Dokumen di Kampus</b><span className="inline-block mt-1 text-[11px] font-bold text-brand bg-brand-soft rounded-md px-2 py-0.5">Sedang dikerjakan</span></span>
            <ChevronRight size={18} className="text-slate-400" />
          </button>
        )}

        <div className="mt-5 flex items-center justify-between"><h2 className="font-extrabold text-[15px]">Rekomendasi Helper</h2><button onClick={() => d.lock('Daftar Helper')} className="text-[12.5px] font-bold text-brand">Lihat Semua</button></div>
        <div className="mt-2.5 flex items-center gap-3 p-3 rounded-[18px] border border-line">
          <Avatar size={44} />
          <div className="flex-1 min-w-0"><b className="block text-[14px]">{HELPERS[0].name}</b><span className="text-[12px] text-muted"><Star size={12} className="inline text-amber-400 fill-amber-400 -mt-0.5" /> <b className="text-amber-500">{HELPERS[0].rating}</b> ({HELPERS[0].tasks} tugas)</span></div>
          <span className="text-[10.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">{HELPERS[0].distance}</span>
          <button onClick={() => d.lock('Ajak Helper langsung')} className="bg-brand text-white text-[12.5px] font-bold rounded-full px-4 py-1.5">Ajak</button>
        </div>
        <div className="flex justify-center gap-1.5 mt-2.5"><i className="w-5 h-1.5 rounded-full bg-brand" /><i className="w-1.5 h-1.5 rounded-full bg-slate-200" /><i className="w-1.5 h-1.5 rounded-full bg-slate-200" /></div>

        <div className="mt-4 rounded-[20px] p-4 flex items-center gap-3 text-white" style={{ background: 'linear-gradient(100deg,#0a56e0,#2a78ff)' }}>
          <span className="w-11 h-11 rounded-xl bg-white/20 grid place-items-center shrink-0"><ShieldCheck size={22} /></span>
          <span className="flex-1"><b className="block text-[13.5px] leading-tight">Aman, Terpercaya, dan Terverifikasi</b><span className="text-[11px] text-white/80 leading-snug block mt-0.5">Semua Mitra di SURUH telah melalui proses verifikasi.</span></span>
          <span className="w-11 h-11 rounded-xl border border-white/40 bg-white/15 grid place-items-center"><Check size={22} /></span>
        </div>
      </div>
      <BottomNav active="home" />
    </div>
  )
}
