import { useEffect, useState } from 'react'
import { AlertTriangle, Check, Loader2, MessageSquare, Tag, Star, ChevronRight, Send, X, ClipboardList, Receipt } from 'lucide-react'
import { useDemo, totalOf } from '../state/DemoContext'
import { AUTO_STAGES, HELPERS, STEPS, STEP_MS } from '../data/mock'
import { Button, Card, InfoNote, Row, Screen, Sheet } from '../components/ui/Kit'
import { Avatar, BookPhoto, ReceiptPhoto, SuccessBurst } from '../components/ui/Illustrations'
import { rupiah, dateTime } from '../lib/format'
import { helperOf, useOrder } from './Flow'
import { CategoryIcon } from '../components/ui/Icons'
import BottomNav from '../components/ui/BottomNav'
import { statusLabel } from './Home'

function Timeline({ stage, done }) {
  return (
    <ol className="mt-1" aria-label="Progres pesanan">
      {STEPS.map((s, i) => {
        const complete = done ? true : i < stage
        const cur = !done && i === stage
        return (
          <li key={s.id} className="flex gap-3 relative" aria-current={cur ? 'step' : undefined}>
            <div className="flex flex-col items-center">
              <span className={`w-[22px] h-[22px] rounded-full grid place-items-center shrink-0 z-10 transition-colors ${complete ? 'bg-ok text-white' : cur ? 'bg-brand ring-[5px] ring-brand/20' : 'border-[1.5px] border-slate-300 bg-white'}`}>
                {complete ? <Check size={13} strokeWidth={3.5} /> : cur ? <i className="w-2 h-2 rounded-full bg-white" /> : null}
              </span>
              {i < STEPS.length - 1 && <span className={`w-[2px] flex-1 min-h-[14px] ${i < stage || done ? 'bg-ok' : 'bg-slate-200'}`} />}
            </div>
            <div className="pb-2.5 -mt-0.5">
              <p className={`text-[13.5px] leading-tight ${cur ? 'text-brand font-extrabold' : complete ? 'font-bold' : 'text-slate-400 font-medium'}`}>{s.label}</p>
              {cur && s.note && <p className="text-[11.5px] text-muted leading-snug mt-0.5">{s.note}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function Tracking() {
  const d = useDemo(); const o = useOrder(); const h = helperOf(o)
  const [confirmCancel, setConfirmCancel] = useState(false)
  const active = o?.status === 'active'
  const stage = o?.stage ?? 0

  useEffect(() => {
    if (!active || !AUTO_STAGES.includes(stage)) return
    const t = setTimeout(() => d.patchOrder(o.id, { stage: stage + 1 }), STEP_MS)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, stage, o?.id])

  if (!o) return null
  const cancel = () => { d.patchOrder(o.id, { status: 'cancelled' }); setConfirmCancel(false); d.replace('cancelled', { id: o.id }) }
  const helperCancel = () => {
    const other = HELPERS.find((x) => x.id !== o.helperId) || HELPERS[0]
    d.patchOrder(o.id, { status: 'searching', stage: 0, helperId: other.id, priceApproved: false })
    d.showToast('Helper membatalkan tugas (simulasi). Mencari Helper pengganti…')
    d.replace('searching', { id: o.id })
  }

  let action = null
  if (o.status === 'completed') {
    action = <Button icon={Star} onClick={() => d.go('rating', { id: o.id })}>{o.rating ? 'Lihat Review' : 'Beri Rating'}</Button>
  } else if (stage === 4) {
    action = <>
      <InfoNote tone="warn" icon={AlertTriangle}>Helper menemukan barang dengan harga berbeda dari budget. Pembelian menunggu keputusanmu.</InfoNote>
      <Button icon={Tag} onClick={() => d.go('price', { id: o.id })} data-testid="lihat-harga">Lihat Harga Barang</Button></>
  } else if (stage === 6) {
    action = <Button icon={Receipt} onClick={() => d.go('proof', { id: o.id })} data-testid="lihat-bukti">Lihat Bukti Pembelian</Button>
  } else if (stage === 8) {
    action = <Button icon={Check} onClick={() => d.go('received', { id: o.id })} data-testid="konfirmasi-terima">Konfirmasi Barang Diterima</Button>
  } else if (active) {
    action = <InfoNote icon={Loader2}><span className="font-bold block">{STEPS[stage]?.note}</span><span className="text-muted text-[11.5px]">Progres berjalan otomatis (simulasi demo).</span></InfoNote>
  }

  return (
    <Screen title="Tracking Pengerjaan" align="left" subtitle="Pantau progres tugasmu." onBack={() => d.resetTo('home')}
      footer={<>
        {action}
        {active && <div className="flex flex-col items-center gap-1 text-[12.5px]">
          <button onClick={helperCancel} className="text-brand underline underline-offset-2 font-semibold" data-testid="helper-cancel">Demo: Helper membatalkan</button>
          {stage < 5 && <button onClick={() => setConfirmCancel(true)} className="text-brand underline underline-offset-2 font-semibold" data-testid="batalkan">Batalkan pesanan</button>}
        </div>}
      </>}>
      <button onClick={() => d.lock('Profil Helper')} className="w-full flex items-center gap-3 p-2.5 rounded-2xl bg-slate-50 mb-3 text-left">
        <Avatar size={38} />
        <span className="flex-1 leading-tight"><b className="text-[13.5px] block">{h.name}</b><span className="text-[11.5px] text-muted"><Star size={11} className="inline fill-amber-400 text-amber-400 -mt-0.5" /> {h.rating}</span></span>
        <span className="text-[11px] font-bold text-brand bg-white border border-brand-line rounded-md px-2 py-0.5 whitespace-nowrap shrink-0" data-testid="status-chip">{statusLabel(o)}</span>
      </button>
      <Timeline stage={stage} done={o.status === 'completed'} />
      <Sheet open={confirmCancel} onClose={() => setConfirmCancel(false)} title="Batalkan pesanan?">
        <p className="text-[13px] text-muted mb-4">Pesanan akan dibatalkan dan dana dikembalikan ke metode pembayaranmu (simulasi).</p>
        <Button variant="danger" onClick={cancel} data-testid="ya-batalkan">Ya, Batalkan Pesanan</Button>
        <Button variant="plain" className="mt-2" onClick={() => setConfirmCancel(false)}>Tidak</Button>
      </Sheet>
    </Screen>
  )
}

/* Persetujuan harga */
export function Price() {
  const d = useDemo(); const o = useOrder()
  const [confirm, setConfirm] = useState(false)
  if (!o) return null
  const diff = o.actualPrice - o.budget
  const approve = () => { d.patchOrder(o.id, { priceApproved: true, stage: 5 }); d.showToast('Harga disetujui. Helper melanjutkan pembelian.'); d.back() }
  return (
    <Screen title="Persetujuan Harga" subtitle="Helper menemukan barang dengan harga berbeda dari budget."
      footer={<>
        <Button icon={Check} onClick={approve} data-testid="setujui">Setujui Harga</Button>
        <Button variant="danger" onClick={() => setConfirm(true)}>Tolak & Batalkan Pesanan</Button>
        <Button variant="outline" icon={MessageSquare} onClick={() => d.lock('Chat dengan Helper')}>Chat dengan Helper</Button></>}>
      <div className="flex gap-3 items-center"><BookPhoto className="w-[92px] h-[120px] shrink-0" /><div><b className="text-[14px]">{o.itemName}</b><p className="text-[12px] text-muted">{o.qty} pcs · {o.location.split('–')[1]?.trim() || o.location}</p></div></div>
      <Card className="mt-4 px-4 py-3"><b className="text-[13.5px]">Perbandingan Harga</b>
        <div className="mt-1.5"><Row label="Budget maksimal" value={rupiah(o.budget)} strong /><Row label="Harga di toko" value={rupiah(o.actualPrice)} strong />
          <div className="border-t border-line mt-1.5 pt-2 flex justify-between"><b className="text-[13px]">Selisih</b><b className="text-amber-600" data-testid="selisih">+ {rupiah(diff)}</b></div></div></Card>
      <InfoNote className="mt-3">Jika kamu setuju, selisih {rupiah(diff)} akan dibayarkan dari dana transaksimu. Total menjadi <b>{rupiah(totalOf(o) + diff)}</b>.</InfoNote>
      <Sheet open={confirm} onClose={() => setConfirm(false)} title="Batalkan pesanan?">
        <p className="text-[13px] text-muted mb-4">Pesanan akan dibatalkan dan dana dikembalikan (simulasi).</p>
        <Button variant="danger" onClick={() => { d.patchOrder(o.id, { status: 'cancelled' }); setConfirm(false); d.replace('cancelled', { id: o.id }) }}>Ya, Batalkan Pesanan</Button>
        <Button variant="plain" className="mt-2" onClick={() => setConfirm(false)}>Tidak</Button>
      </Sheet>
    </Screen>
  )
}

/* Bukti Pembelian */
export function Proof() {
  const d = useDemo(); const o = useOrder()
  if (!o) return null
  const when = dateTime(new Date(o.createdAt + 11 * 60000))
  const next = () => { if (o.stage === 6) d.patchOrder(o.id, { stage: 7 }); d.back() }
  return (
    <Screen title="Bukti Pembelian" align="left" subtitle="Helper telah membeli barang dan mengirim bukti pembelian."
      footer={<><Button onClick={next} data-testid="proof-lanjut">Lanjutkan</Button><Button variant="outline" icon={MessageSquare} onClick={() => d.lock('Chat dengan Helper')}>Chat dengan Helper</Button></>}>
      <div className="grid grid-cols-2 gap-3 items-stretch">
        <BookPhoto className="h-full" /><ReceiptPhoto price={o.actualPrice} date={when} />
      </div>
      <div className="flex justify-between text-[11px] text-muted mt-1 px-1"><span>Foto barang</span><span>Foto struk</span></div>
      <Card className="mt-3 px-4 py-3"><b className="text-[13.5px]">Detail Pembelian</b>
        <div className="mt-1"><Row label="Barang" value={o.itemName} strong /><Row label="Harga" value={rupiah(o.actualPrice)} strong /><Row label="Toko" value={o.location} strong /><Row label="Waktu pembelian" value={when} strong /></div></Card>
    </Screen>
  )
}

/* Konfirmasi Barang Diterima */
export function Received() {
  const d = useDemo(); const o = useOrder()
  const [issue, setIssue] = useState(false)
  const [reason, setReason] = useState('')
  if (!o) return null
  const done = () => { d.patchOrder(o.id, { stage: 9, status: 'completed' }); d.replace('rating', { id: o.id }) }
  const reasons = ['Barang tidak sesuai permintaan', 'Barang belum saya terima', 'Kondisi barang bermasalah', 'Lainnya']
  return (
    <Screen title="Konfirmasi Barang Diterima" align="left" subtitle="Apakah barang sudah kamu terima sesuai permintaan?">
      <Card className="px-4 py-3"><b className="text-[13.5px]">Detail Pesanan</b>
        <div className="mt-1"><Row label="Barang" value={`${o.itemName} (${o.qty} pcs)`} strong /><Row label="Dibeli di" value={o.location.replace('Mall ', '')} strong /><Row label="Harga aktual" value={rupiah(o.actualPrice)} strong /></div></Card>
      <div className="mt-3 rounded-[16px] border-[1.5px] border-ok bg-ok-soft p-3.5 flex gap-3 items-center">
        <span className="w-11 h-11 rounded-full bg-ok text-white grid place-items-center shrink-0"><Check size={22} /></span>
        <span><b className="block text-[14px]">Barang sudah diterima?</b><span className="text-[12px] text-muted leading-snug">Jika barang sudah sesuai, konfirmasi untuk menyelesaikan pesanan.</span></span>
      </div>
      <div className="mt-3 flex flex-col gap-2.5">
        <Button icon={Check} onClick={done} data-testid="ya-diterima">Ya, Barang Sudah Diterima</Button>
        <Button variant="outline" icon={AlertTriangle} onClick={() => setIssue(true)}>Ada Kendala</Button>
      </div>
      <Sheet open={issue} onClose={() => setIssue(false)} title="Pilih kendala">
        {reasons.map((r) => (
          <button key={r} onClick={() => setReason(r)} aria-pressed={reason === r} className={`w-full text-left p-3.5 mb-2 rounded-2xl border text-[13.5px] font-semibold ${reason === r ? 'border-brand bg-brand-soft text-brand' : 'border-line'}`}>{r}</button>
        ))}
        <Button disabled={!reason} onClick={() => { setIssue(false); d.showToast('Laporan kendala dikirim (simulasi). Tim SURUH akan meninjau.') }}>Kirim Laporan</Button>
      </Sheet>
    </Screen>
  )
}

/* Rating & Review */
export function Rating() {
  const d = useDemo(); const o = useOrder(); const h = helperOf(o)
  const [stars, setStars] = useState(o?.rating || 5)
  const [text, setText] = useState(o?.review || '')
  const [sent, setSent] = useState(!!o?.rating)
  if (!o) return null
  const submit = () => { d.patchOrder(o.id, { rating: stars, review: text }); setSent(true); d.showToast('Terima kasih! Review terkirim.') }
  return (
    <Screen back={false}
      footer={sent
        ? <Button onClick={() => d.resetTo('home')} data-testid="ke-beranda">Kembali ke Beranda</Button>
        : <Button icon={Send} onClick={submit} data-testid="kirim-review">Kirim Review</Button>}>
      <div className="flex flex-col items-center text-center">
        <SuccessBurst size={70} />
        <h1 className="text-[21px] font-extrabold">Pesanan Selesai!</h1>
        <p className="text-[13px] text-muted mt-1 max-w-[290px]">Dana sebesar <b className="text-ink">{rupiah(o.fee)}</b> telah diteruskan kepada {h.name} Terima kasih telah menggunakan SURUH! 🎉</p>
      </div>
      <h2 className="font-extrabold text-[15px] mt-4">Beri Rating & Review</h2>
      <p className="text-[12.5px] text-muted mb-2">Bagaimana pengalamanmu dengan Helper?</p>
      <Card className="p-3.5">
        <div className="flex items-center gap-3"><Avatar size={42} /><div><b className="block text-[14px]">{h.name}</b><span className="text-[12px] text-muted"><Star size={11} className="inline fill-amber-400 text-amber-400 -mt-0.5" /> <b className="text-ink">{h.rating}</b> ({h.tasks} tugas)</span></div></div>
        <div className="flex justify-center gap-2.5 my-3.5" role="radiogroup" aria-label="Rating bintang">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} role="radio" aria-checked={stars === n} aria-label={`${n} bintang`} disabled={sent} onClick={() => setStars(n)}>
              <Star size={34} className={n <= stars ? 'fill-amber-400 text-amber-400' : 'text-slate-300'} />
            </button>
          ))}
        </div>
        <div className="border border-line rounded-[14px] p-3 bg-slate-50/60">
          <textarea value={text} disabled={sent} maxLength={200} rows={3} onChange={(e) => setText(e.target.value)} aria-label="Review"
            placeholder="Ceritakan pengalamanmu, mis. “Pelayanannya cepat, komunikatif, dan sesuai permintaan.”" className="w-full resize-none bg-transparent outline-none text-[13px] leading-snug" />
          <p className="text-right text-[10.5px] text-muted">{text.length}/200</p>
        </div>
      </Card>
    </Screen>
  )
}

/* Pesanan (tab) */
export function Orders() {
  const d = useDemo()
  const open = (o) => {
    if (o.status === 'searching') d.go('searching', { id: o.id })
    else if (o.status === 'active') d.go('tracking', { id: o.id })
    else if (o.status === 'completed') d.go('rating', { id: o.id })
    else d.showToast('Pesanan ini sudah dibatalkan.')
  }
  const running = d.orders.filter((o) => ['searching', 'active'].includes(o.status))
  const past = d.orders.filter((o) => !['searching', 'active'].includes(o.status))
  const Item = ({ o }) => (
    <button onClick={() => open(o)} data-testid="order-item" className="w-full flex items-center gap-3 p-3 rounded-[18px] border border-line text-left mb-2.5">
      <CategoryIcon id="beli" box={44} />
      <span className="flex-1 min-w-0"><b className="block text-[14px] truncate">Beli – {o.itemName}</b><span className="text-[11.5px] text-muted">{o.id} · {rupiah(totalOf(o))}</span></span>
      <span className={`text-[10.5px] font-bold rounded-md px-2 py-0.5 ${o.status === 'completed' ? 'bg-emerald-50 text-emerald-700' : o.status === 'cancelled' ? 'bg-slate-100 text-slate-500' : 'bg-brand-soft text-brand'}`}>{statusLabel(o)}</span>
      <ChevronRight size={16} className="text-slate-400" />
    </button>
  )
  return (
    <div className="h-full flex flex-col bg-white anim-screen">
      <div className="flex-1 min-h-0 overflow-y-auto app-scroll px-5 pt-4 sm:pt-[56px] pb-4">
        <h1 className="text-[22px] font-extrabold">Pesanan</h1>
        <p className="text-[12.5px] text-muted mb-4">Lihat dan lacak semua pesanan SURUH-mu.</p>
        {d.orders.length === 0 && (
          <div className="text-center py-14 flex flex-col items-center gap-2"><span className="w-16 h-16 rounded-full bg-brand-soft text-brand grid place-items-center"><ClipboardList size={28} /></span>
            <b>Belum ada pesanan</b><p className="text-[12.5px] text-muted max-w-[230px]">Buat SURUH pertamamu, lalu lacak progresnya di sini.</p>
            <Button className="!w-auto px-6 mt-2" onClick={() => d.go('buat')}>Buat SURUH</Button></div>)}
        {running.length > 0 && <><h2 className="font-extrabold text-[13px] mb-2">Berjalan</h2>{running.map((o) => <Item key={o.id} o={o} />)}</>}
        {past.length > 0 && <><h2 className="font-extrabold text-[13px] mb-2 mt-3">Riwayat</h2>{past.map((o) => <Item key={o.id} o={o} />)}</>}
      </div>
      <BottomNav active="orders" />
    </div>
  )
}

export function Cancelled() {
  const d = useDemo()
  return (
    <Screen back={false} footer={<Button onClick={() => d.resetTo('home')}>Kembali ke Beranda</Button>}>
      <div className="min-h-[420px] flex flex-col items-center justify-center text-center gap-2">
        <span className="w-20 h-20 rounded-full bg-red-50 text-red-500 grid place-items-center anim-pop"><X size={40} strokeWidth={3} /></span>
        <h1 className="font-extrabold text-[21px] mt-2">Pesanan Dibatalkan</h1>
        <p className="text-[13px] text-muted max-w-[260px]">Dana akan dikembalikan ke metode pembayaranmu (simulasi). Kamu bisa membuat SURUH baru kapan saja.</p>
      </div>
    </Screen>
  )
}
