import { useEffect, useRef } from 'react'
import { ChevronRight, Check, MapPin, Calendar, FileText, Wallet, ShoppingBag, Star, Loader2, MessageSquare } from 'lucide-react'
import { useDemo, totalOf } from '../state/DemoContext'
import { HELPERS } from '../data/mock'
import { Button, Card, Row, Screen } from '../components/ui/Kit'
import { Avatar, SuccessBurst } from '../components/ui/Illustrations'
import { rupiah } from '../lib/format'

export const useOrder = () => {
  const d = useDemo()
  const id = d.screen.params?.id
  return d.orders.find((o) => o.id === id) || d.activeOrder || d.orders[0]
}
export const helperOf = (o) => HELPERS.find((h) => h.id === o?.helperId) || HELPERS[0]

/* Pembayaran diproses (simulasi) */
export function Paying() {
  const d = useDemo()
  const done = useRef(false)
  useEffect(() => {
    const t = setTimeout(() => {
      if (done.current) return
      done.current = true
      const id = d.createOrder()
      d.replace('paid', { id })
    }, 1600)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <Screen back={false}>
      <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center gap-3" role="status">
        <Loader2 className="animate-spin text-brand" size={44} />
        <h1 className="font-extrabold text-[19px]">Memproses pembayaran…</h1>
        <p className="text-[13px] text-muted max-w-[250px]">Simulasi pembayaran {d.draft.payMethod}. Tidak ada transaksi nyata.</p>
      </div>
    </Screen>
  )
}

const Detail = ({ icon: I, label, children }) => (
  <div className="flex gap-3 py-2"><I size={19} className="text-brand mt-0.5 shrink-0" /><div><b className="block text-[13.5px]">{label}</b><span className="text-[13px] text-ink/85 leading-snug">{children}</span></div></div>
)

/* Pembayaran Berhasil */
export function Paid() {
  const d = useDemo(); const o = useOrder()
  return (
    <Screen back={false} footer={<>
      <Button onClick={() => d.replace('searching', { id: o.id })} data-testid="lihat-status">Lihat Status Pesanan</Button>
      <Button variant="plain" onClick={() => d.resetTo('home')}>Kembali ke Beranda</Button></>}>
      <div className="flex flex-col items-center text-center -mt-1">
        <SuccessBurst size={78} />
        <h1 className="text-[21px] font-extrabold mt-1">Pembayaran Berhasil!</h1>
        <p className="text-[13px] text-muted mt-1 max-w-[270px]">Pesananmu telah dibuat dan sedang dicocokkan dengan Helper yang tersedia.</p>
        <p className="text-[10.5px] text-slate-400 mt-1">Simulasi — tidak ada pembayaran sungguhan.</p>
      </div>
      <h2 className="font-extrabold text-[15px] mt-4 mb-1">Detail Pesanan</h2>
      <Detail icon={ShoppingBag} label="Jenis Bantuan">Beli</Detail>
      <Detail icon={FileText} label="Detail Tugas">{o.description}</Detail>
      <Detail icon={MapPin} label="Lokasi">{o.location}</Detail>
      <Detail icon={Calendar} label="Waktu Pengerjaan">{o.time}</Detail>
      <div className="flex gap-3 py-2 items-center"><Wallet size={19} className="text-brand shrink-0" /><b className="flex-1 text-[13.5px]">Total Pembayaran</b><b className="text-brand">{rupiah(totalOf(o))}</b></div>
    </Screen>
  )
}

/* Mencari Helper (simulasi) */
export function Searching() {
  const d = useDemo(); const o = useOrder()
  useEffect(() => {
    if (!o) return
    const t = setTimeout(() => {
      d.patchOrder(o.id, { status: 'active', stage: 2 })
      d.replace('found', { id: o.id })
    }, 3200)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [o?.id])
  if (!o) return null
  return (
    <Screen back={false} footer={<Button variant="plain" onClick={() => d.resetTo('home')}>Kembali ke Beranda</Button>}>
      <div className="min-h-[430px] flex flex-col items-center justify-center text-center" role="status">
        <div className="relative w-44 h-44 grid place-items-center">
          {[0, 0.7, 1.4].map((dl) => <span key={dl} className="absolute inset-0 rounded-full border-2 border-brand/50 anim-radar" style={{ animationDelay: `${dl}s` }} />)}
          <span className="relative w-20 h-20 rounded-full bg-brand text-white grid place-items-center shadow-lg"><MapPin size={34} /></span>
        </div>
        <h1 className="font-extrabold text-[20px] mt-5">Mencari Helper…</h1>
        <p className="text-[13px] text-muted mt-1 max-w-[260px]">Mencocokkan pesananmu dengan Helper yang tersedia di sekitar {o.location.split('–')[0].trim()}.</p>
        <p className="text-[10.5px] text-slate-400 mt-2">Simulasi pencocokan Helper.</p>
      </div>
    </Screen>
  )
}

/* Helper Ditemukan */
export function Found() {
  const d = useDemo(); const o = useOrder(); const h = helperOf(o)
  if (!o) return null
  return (
    <Screen back={false} footer={<>
      <Button variant="outline" icon={MessageSquare} onClick={() => d.lock('Chat dengan Helper')}>Chat dengan Helper</Button>
      <Button icon={MapPin} onClick={() => d.replace('tracking', { id: o.id })} data-testid="lacak">Lacak Pengerjaan</Button></>}>
      <div className="flex flex-col items-center text-center">
        <SuccessBurst size={72} />
        <h1 className="text-[21px] font-extrabold">Helper Ditemukan!</h1>
        <p className="text-[13px] text-muted mt-1">Helper telah menerima tugasmu dan siap mengerjakan.</p>
      </div>
      <button onClick={() => d.lock('Profil Helper')} className="w-full mt-4 flex items-center gap-3 p-3 rounded-[18px] border border-line text-left">
        <Avatar size={52} />
        <span className="flex-1"><b className="block text-[15px]">{h.name}</b><span className="text-[12.5px] text-muted"><Star size={12} className="inline fill-amber-400 text-amber-400 -mt-0.5" /> <b className="text-ink">{h.rating}</b> ({h.tasks} tugas)</span>
          <span className="mt-1 flex items-center gap-1 w-fit text-[11px] font-bold text-emerald-700 bg-emerald-50 rounded-md px-2 py-0.5"><Check size={12} /> Terverifikasi</span></span>
        <ChevronRight size={16} className="text-slate-400" />
      </button>
      <Card className="mt-3 px-4 py-3">
        <b className="text-[14px]">Detail Pesanan</b>
        <div className="mt-1"><Row label="Jenis Bantuan" value="Beli" strong /><Row label="Barang" value={`${o.itemName} (${o.qty} pcs)`} strong /><Row label="Budget barang" value={rupiah(o.budget)} strong />
          <div className="border-t border-line mt-1.5 pt-1.5 flex justify-between"><b className="text-[13px]">Total dana transaksi</b><b className="text-brand">{rupiah(totalOf(o))}</b></div></div>
      </Card>
    </Screen>
  )
}
