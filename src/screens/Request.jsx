import { Calendar, Check, CalendarClock, Info, MapPin, Shield, ShieldCheck, Wallet, Zap, ChevronRight, ShoppingBag, ImagePlus, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useDemo } from '../state/DemoContext'
import { CATEGORIES, COSTS, FEE, LOCATIONS, PAYMENT_METHODS, TIMES } from '../data/mock'
import { Button, Card, InfoNote, Row, Screen, Sheet, Stepper } from '../components/ui/Kit'
import { CategoryIcon } from '../components/ui/Icons'
import { rupiah, parseRupiah } from '../lib/format'

const Field = ({ label, children }) => (
  <label className="block border border-line rounded-[16px] px-3.5 pt-2 pb-2.5 bg-white focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15">
    <span className="block text-[11px] text-muted">{label}</span>{children}
  </label>
)
const inputCls = 'w-full bg-transparent outline-none text-[15px] font-semibold text-ink placeholder:text-slate-300 placeholder:font-normal'

/* 1. Buat SURUH ------------------------------------------------------- */
export function BuatSuruh() {
  const d = useDemo()
  const { description } = d.draft
  return (
    <Screen noPad footer={<Button arrow disabled={!description.trim()} onClick={() => d.go('detail')} data-testid="lanjut-buat">Lanjutkan</Button>}>
      <div className="px-5">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-[16px] bg-brand text-white p-3 flex items-center gap-2.5 shadow-[0_8px_16px_-8px_rgba(37,99,235,.8)]" aria-current="true">
            <span className="w-9 h-9 rounded-full bg-white/20 grid place-items-center shrink-0"><Zap size={17} /></span>
            <span className="leading-tight"><b className="block text-[13px]">SURUH Sekarang</b><span className="text-[10.5px] text-white/85">Dikerjakan segera</span></span>
          </div>
          <button onClick={() => d.lock('SURUH Nanti (penjadwalan)')} className="rounded-[16px] border border-line p-3 flex items-center gap-2.5 text-left">
            <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-500 grid place-items-center shrink-0"><CalendarClock size={17} /></span>
            <span className="leading-tight"><b className="block text-[13px]">SURUH Nanti</b><span className="text-[10.5px] text-muted">Jadwalkan sesuai waktu</span></span>
          </button>
        </div>
        <h2 className="mt-5 mb-2.5 font-extrabold text-[14px]">Pilih Jenis Bantuan</h2>
        <div className="flex justify-between">
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => !c.active && d.lock(`SURUH ${c.label}`)} aria-pressed={c.active} aria-label={c.active ? `${c.label} (dipilih)` : `${c.label} (segera hadir)`}
              className="flex flex-col items-center gap-1.5 w-[58px]">
              <span className={`rounded-[18px] ${c.active ? 'ring-2 ring-brand ring-offset-2' : ''}`}><CategoryIcon id={c.id} box={54} radius={18} /></span>
              <span className={`text-[12px] ${c.active ? 'font-extrabold' : 'font-medium text-muted'}`}>{c.label}</span>
            </button>
          ))}
        </div>
        <h2 className="mt-6 mb-2 font-extrabold text-[14px]">Apa yang perlu dibantu?</h2>
        <div className="border border-line rounded-[16px] p-3.5 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15">
          <textarea value={description} maxLength={200} rows={4} onChange={(e) => d.setDraft({ description: e.target.value })}
            aria-label="Deskripsi kebutuhan" className="w-full resize-none outline-none text-[14px] leading-snug" placeholder="Contoh: Belikan buku di toko buku terdekat." />
          <p className="text-right text-[11px] text-muted">{description.length}/200</p>
        </div>
        <InfoNote icon={ShieldCheck} className="mt-4">Pembayaran aman di <b>SURUH</b>. Dana akan dikirim ke Helper setelah tugas selesai dan kamu konfirmasi.</InfoNote>
      </div>
    </Screen>
  )
}

/* 2. Detail Barang ----------------------------------------------------- */
export function DetailBarang() {
  const d = useDemo()
  const { itemName, qty, alternative } = d.draft
  const fileRef = useRef()
  const [err, setErr] = useState('')
  const pick = (e) => {
    const f = e.target.files?.[0]; if (!f) return
    if (!['image/jpeg', 'image/png'].includes(f.type)) return setErr('Format harus JPG atau PNG.')
    if (f.size > 5 * 1024 * 1024) return setErr('Ukuran foto maksimal 5 MB.')
    setErr(''); d.setPhoto(URL.createObjectURL(f))
  }
  return (
    <Screen title="Detail Barang" subtitle="Jelaskan barang yang ingin dibelikan Helper."
      footer={<Button arrow disabled={!itemName.trim() || qty < 1} onClick={() => d.go('budget')} data-testid="lanjut-detail">Lanjutkan</Button>}>
      <div className="flex flex-col gap-3">
        <Field label="Nama Barang"><input className={inputCls} value={itemName} onChange={(e) => d.setDraft({ itemName: e.target.value })} placeholder="Contoh: Manajemen SDM" aria-label="Nama barang" /></Field>
        <div>
          <p className="font-extrabold text-[13px] mb-1.5">Foto Referensi</p>
          {d.photo ? (
            <div className="relative rounded-[16px] overflow-hidden border border-line"><img src={d.photo} alt="Foto referensi" className="w-full h-32 object-cover" />
              <button aria-label="Hapus foto" onClick={() => d.setPhoto(null)} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white grid place-items-center"><X size={15} /></button></div>
          ) : (
            <button onClick={() => fileRef.current.click()} className="w-full rounded-[16px] border-[1.5px] border-dashed border-brand py-5 flex flex-col items-center gap-0.5">
              <span className="font-bold text-brand text-[14px] flex items-center gap-1.5"><ImagePlus size={16} /> Upload Foto</span><span className="text-[11px] text-muted">JPG/PNG, maks. 5 MB</span>
            </button>
          )}
          <input ref={fileRef} type="file" accept="image/png,image/jpeg" className="hidden" onChange={pick} data-testid="photo-input" />
          {err && <p className="text-[12px] text-red-600 mt-1" role="alert">{err}</p>}
        </div>
        <Field label="Jumlah">
          <span className="flex items-center gap-1"><input type="number" min={1} max={99} className={`${inputCls} !w-16`} value={qty}
            onChange={(e) => d.setDraft({ qty: Math.max(1, Math.min(99, parseInt(e.target.value, 10) || 1)) })} aria-label="Jumlah" /><span className="text-[15px] font-semibold">pcs</span></span>
        </Field>
        <p className="font-extrabold text-[13px] mt-1">Catatan barang: boleh cari alternatif?</p>
        <div className="grid grid-cols-2 gap-2.5">
          {[[true, 'Ya'], [false, 'Tidak']].map(([v, l]) => (
            <button key={l} aria-pressed={alternative === v} onClick={() => d.setDraft({ alternative: v })}
              className={`h-12 rounded-[16px] font-bold text-[14px] border-[1.5px] ${alternative === v ? 'border-brand bg-brand-soft text-brand' : 'border-line bg-white'}`}>{l}</button>
          ))}
        </div>
      </div>
    </Screen>
  )
}

/* 3. Budget ------------------------------------------------------------ */
export function BudgetBarang() {
  const d = useDemo()
  const { budget } = d.draft
  const bad = budget < 10000 || budget > 5000000
  return (
    <Screen title="Budget Barang" subtitle="Tentukan batas maksimal harga barang."
      footer={<Button arrow disabled={bad} onClick={() => d.go('lokasi')} data-testid="lanjut-budget">Lanjutkan</Button>}>
      <p className="font-extrabold text-[13px] mb-2">Budget maksimal barang</p>
      <Field label="Rupiah">
        <input inputMode="numeric" className={`${inputCls} !text-[26px] !font-extrabold`} aria-label="Budget maksimal"
          value={budget ? rupiah(budget) : 'Rp '} onChange={(e) => d.setDraft({ budget: parseRupiah(e.target.value) })} />
      </Field>
      {bad && <p className="text-[12px] text-red-600 mt-1.5" role="alert">Budget minimal Rp 10.000 dan maksimal Rp 5.000.000.</p>}
      <InfoNote className="mt-3">Budget ini adalah batas maksimal harga barang. Helper tidak perlu menggunakan uang pribadi untuk menutupi selisih.</InfoNote>
    </Screen>
  )
}

/* 4. Lokasi & Waktu ---------------------------------------------------- */
export function LokasiWaktu() {
  const d = useDemo()
  const [sheet, setSheet] = useState(null)
  const loc = LOCATIONS.find((l) => l.name === d.draft.location) || LOCATIONS[0]
  const Row2 = ({ icon: I, title, sub, onClick, id }) => (
    <button onClick={onClick} data-testid={id} className="w-full flex items-center gap-3 p-3 rounded-[18px] border border-line text-left">
      <span className="w-11 h-11 rounded-xl bg-brand-soft text-brand grid place-items-center shrink-0"><I size={20} /></span>
      <span className="flex-1"><b className="block text-[14px]">{title}</b><span className="text-[12px] text-muted">{sub}</span></span>
      <ChevronRight size={16} className="text-slate-400" />
    </button>
  )
  return (
    <Screen title="Lokasi & Waktu" subtitle="Di mana barang dibeli dan kapan dibutuhkan."
      footer={<Button arrow onClick={() => d.go('fee')} data-testid="lanjut-lokasi">Lanjutkan</Button>}>
      <div className="flex flex-col gap-3">
        <Row2 icon={MapPin} title={loc.name} sub={loc.hint} onClick={() => setSheet('loc')} id="pick-loc" />
        <Row2 icon={Calendar} title={d.draft.time} sub="Waktu pengerjaan" onClick={() => setSheet('time')} id="pick-time" />
        <InfoNote>Pastikan toko sesuai agar Helper dapat menemukan barangnya.</InfoNote>
      </div>
      <Sheet open={sheet === 'loc'} onClose={() => setSheet(null)} title="Pilih lokasi pembelian">
        {LOCATIONS.map((l) => <Opt key={l.name} on={l.name === d.draft.location} onClick={() => { d.setDraft({ location: l.name }); setSheet(null) }}>{l.name}</Opt>)}
      </Sheet>
      <Sheet open={sheet === 'time'} onClose={() => setSheet(null)} title="Pilih waktu pengerjaan">
        {TIMES.map((t) => <Opt key={t} on={t === d.draft.time} onClick={() => { d.setDraft({ time: t }); setSheet(null) }}>{t}</Opt>)}
      </Sheet>
    </Screen>
  )
}
export const Opt = ({ on, onClick, children }) => (
  <button onClick={onClick} className={`w-full flex items-center justify-between text-left p-3.5 mb-2 rounded-2xl border text-[14px] font-semibold ${on ? 'border-brand bg-brand-soft text-brand' : 'border-line'}`}>
    {children}{on && <Check size={18} />}
  </button>
)

/* 5. Fee Helper -------------------------------------------------------- */
export function FeeHelper() {
  const d = useDemo()
  return (
    <Screen title="Fee Helper" subtitle="Biaya pengerjaan untuk Helper."
      footer={<Button arrow onClick={() => d.go('konfirmasi')} data-testid="lanjut-fee">Lanjutkan</Button>}>
      <p className="font-extrabold text-[13px] mb-2">Estimasi Fee untuk Helper</p>
      <Stepper value={d.draft.fee} onChange={(fee) => d.setDraft({ fee })} min={FEE.min} max={FEE.max} step={FEE.step} format={rupiah} />
      <p className="text-center text-[11.5px] text-muted mt-2">Rentang fee {rupiah(FEE.min)} – {rupiah(FEE.max)}, naik per {rupiah(FEE.step)}.</p>
      <InfoNote className="mt-3">Fee Helper adalah biaya pengerjaan dan terpisah dari harga barang.</InfoNote>
    </Screen>
  )
}

/* 6. Konfirmasi Pesanan ----------------------------------------------- */
export function Konfirmasi() {
  const d = useDemo()
  const { draft: x } = d
  const [sheet, setSheet] = useState(false)
  const total = x.budget + x.fee + COSTS.travel + COSTS.service
  return (
    <Screen title="Konfirmasi Pesanan" subtitle="Periksa rincian sebelum melakukan pembayaran."
      footer={<Button arrow onClick={() => d.go('paying')} data-testid="bayar">Konfirmasi & Bayar</Button>}>
      <div className="flex flex-col gap-3">
        <Card className="p-3 flex items-center gap-3"><span className="w-11 h-11 rounded-xl bg-brand-soft text-brand grid place-items-center"><ShoppingBag size={20} /></span>
          <span><b className="block text-[14px]">Beli – {x.itemName}</b><span className="text-[11.5px] text-muted">{x.qty} pcs • Budget maks. {rupiah(x.budget)} • Alternatif: {x.alternative ? 'Ya' : 'Tidak'}</span></span></Card>
        <Card className="px-4 py-2.5"><Row label="Lokasi" value={x.location} strong /><Row label="Waktu" value={x.time} strong /></Card>
        <Card className="px-4 py-3">
          <b className="text-[13.5px]">Rincian Pembayaran</b>
          <div className="mt-1.5">
            <Row label="Estimasi harga barang" value={rupiah(x.budget)} /><Row label="Fee Helper" value={rupiah(x.fee)} />
            <Row label="Estimasi perjalanan" value={rupiah(COSTS.travel)} /><Row label="Service Fee SURUH" value={rupiah(COSTS.service)} />
          </div>
          <div className="border-t border-line mt-1.5 pt-2 flex justify-between items-baseline"><b className="text-[13px]">Total dana transaksi</b><b className="text-brand text-[16px]" data-testid="total">{rupiah(total)}</b></div>
          <p className="text-[10.5px] text-muted mt-1">Dana barang digunakan berdasarkan harga aktual dan persetujuanmu.</p>
        </Card>
        <button onClick={() => setSheet(true)} className="flex items-center gap-3 p-3 rounded-[18px] border border-line text-left">
          <span className="w-11 h-11 rounded-xl bg-brand-soft text-brand grid place-items-center"><Wallet size={20} /></span>
          <span className="flex-1"><b className="block text-[14px]">{x.payMethod}</b><span className="text-[12px] text-muted">{x.payMethod === 'E-Wallet' ? 'GoPay, OVO, DANA, ShopeePay' : 'Dipilih untuk simulasi pembayaran'}</span></span>
          <ChevronRight size={16} className="text-slate-400" />
        </button>
        <InfoNote icon={Shield}><b className="text-brand block mb-0.5">Perlindungan Transaksi</b>SURUH menyediakan perlindungan transaksi melalui pembayaran terkontrol, bukti pengerjaan, pelaporan kendala, dan mekanisme penyelesaian sengketa.</InfoNote>
      </div>
      <Sheet open={sheet} onClose={() => setSheet(false)} title="Metode pembayaran (simulasi)">
        {PAYMENT_METHODS.map((m) => <Opt key={m} on={x.payMethod === m} onClick={() => { d.setDraft({ payMethod: m }); setSheet(false) }}>{m}</Opt>)}
        <p className="text-[11.5px] text-muted mt-1">Prototype ini tidak memproses pembayaran sungguhan.</p>
      </Sheet>
    </Screen>
  )
}
