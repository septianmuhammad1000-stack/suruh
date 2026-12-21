import { ArrowLeft, ArrowRight, Info, Lock, X } from 'lucide-react'
import { useEffect } from 'react'
import { useDemo } from '../../state/DemoContext'

export function Logo({ className = 'h-7' }) {
  return <img src="/assets/suruh-logo.png" alt="SURUH" className={className} draggable={false} />
}

/** Kerangka layar aplikasi: header (back + logo), judul, isi scroll, footer tombol. */
export function Screen({ back = true, title, subtitle, align = 'center', children, footer, noPad = false, onBack }) {
  const d = useDemo()
  return (
    <div className="h-full flex flex-col bg-white anim-screen">
      <header className="shrink-0 pt-4 sm:pt-[56px] px-5 pb-2 flex items-center gap-3 min-h-[44px]">
        {back && (
          <button aria-label="Kembali" onClick={onBack || d.back} className="-ml-1 p-1 rounded-full text-ink hover:bg-slate-100">
            <ArrowLeft size={22} />
          </button>
        )}
        <Logo className="h-7" />
      </header>
      <main className={`flex-1 min-h-0 overflow-y-auto app-scroll ${noPad ? '' : 'px-5'} pb-4`}>
        {title && (
          <div className={`mb-3 ${align === 'center' ? 'text-center' : ''}`}>
            <h1 className="text-[20px] font-extrabold leading-tight text-ink">{title}</h1>
            {subtitle && <p className="text-[12.5px] text-muted mt-1 leading-snug">{subtitle}</p>}
          </div>
        )}
        {children}
      </main>
      {footer && <footer className="shrink-0 px-5 pt-2 pb-6 sm:pb-8 flex flex-col gap-2.5 bg-white">{footer}</footer>}
    </div>
  )
}

export function Button({ variant = 'primary', icon: Icon, arrow, children, className = '', ...p }) {
  const base = 'w-full h-[50px] rounded-full font-bold text-[14.5px] flex items-center justify-center gap-2 transition active:scale-[.98] disabled:opacity-45 disabled:cursor-not-allowed'
  const styles = {
    primary: 'bg-brand text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,.7)] hover:bg-brand-dark',
    outline: 'bg-white text-brand border-[1.5px] border-brand hover:bg-brand-soft',
    plain: 'bg-white text-ink border border-line hover:bg-slate-50',
    danger: 'bg-white text-red-600 border-[1.5px] border-red-300 hover:bg-red-50',
  }
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...p}>
      {Icon && <Icon size={18} strokeWidth={2.4} />}
      {children}
      {arrow && <ArrowRight size={16} strokeWidth={2.6} />}
    </button>
  )
}

export function Card({ children, className = '', as: T = 'div', ...p }) {
  return <T className={`bg-white border border-line rounded-[18px] shadow-[0_1px_3px_rgba(15,23,42,.04)] ${className}`} {...p}>{children}</T>
}

export function InfoNote({ children, tone = 'blue', icon: Icon = Info, className = '' }) {
  const tones = { blue: 'bg-brand-soft text-ink', warn: 'bg-warn-soft border border-amber-200 text-amber-900', green: 'bg-ok-soft text-ink' }
  const ic = { blue: 'text-brand', warn: 'text-amber-500', green: 'text-ok' }
  return (
    <div className={`rounded-[16px] px-3.5 py-3 flex gap-3 items-start text-[12.5px] leading-snug ${tones[tone]} ${className}`}>
      <Icon size={18} className={`${ic[tone]} shrink-0 mt-0.5`} />
      <div>{children}</div>
    </div>
  )
}

export function Row({ label, value, strong, accent }) {
  return (
    <div className="flex justify-between gap-3 text-[13px] py-[3px]">
      <span className="text-muted">{label}</span>
      <span className={`text-right ${strong ? 'font-bold' : 'font-semibold'} ${accent ? 'text-brand' : 'text-ink'}`}>{value}</span>
    </div>
  )
}

export function Sheet({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return
    const h = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="absolute inset-0 z-40 flex items-end anim-fade" role="dialog" aria-modal="true" aria-label={title}>
      <button aria-label="Tutup" className="absolute inset-0 bg-slate-900/45" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-[26px] px-5 pt-3 pb-7 anim-rise max-h-[85%] overflow-y-auto app-scroll">
        <div className="mx-auto w-10 h-1 rounded-full bg-slate-300 mb-3" />
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-extrabold">{title}</h2>
          <button aria-label="Tutup" onClick={onClose} className="p-1 rounded-full hover:bg-slate-100"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

/** Modal "fitur terkunci" - dipakai semua elemen yang belum aktif di prototype. */
export function LockedModal() {
  const { locked, closeLock } = useDemo()
  return (
    <Sheet open={!!locked} onClose={closeLock} title="Segera Hadir">
      <div className="flex flex-col items-center text-center gap-2 pb-1">
        <span className="grid place-items-center w-14 h-14 rounded-full bg-brand-soft text-brand"><Lock size={26} /></span>
        <p className="font-bold text-[15px]">{locked}</p>
        <p className="text-[13px] text-muted leading-snug">Fitur ini akan tersedia pada pengembangan SURUH selanjutnya. Untuk saat ini, coba alur <b>Buat SURUH → Beli</b> dan <b>Tracking</b>.</p>
        <Button className="mt-3" onClick={closeLock}>Mengerti</Button>
      </div>
    </Sheet>
  )
}

export function Toast() {
  const { toast } = useDemo()
  if (!toast) return null
  return (
    <div className="absolute z-50 left-4 right-4 bottom-24 anim-rise" role="status">
      <div className="bg-slate-900 text-white text-[13px] font-semibold rounded-2xl px-4 py-3 text-center shadow-xl">{toast}</div>
    </div>
  )
}

export function Stepper({ value, onChange, min, max, step, format }) {
  const Btn = ({ d, children, label }) => (
    <button aria-label={label} onClick={() => onChange(Math.min(max, Math.max(min, value + d)))}
      disabled={(d < 0 && value <= min) || (d > 0 && value >= max)}
      className="w-11 h-11 rounded-full bg-brand-soft text-brand text-xl font-bold grid place-items-center disabled:opacity-40">{children}</button>
  )
  return (
    <div className="flex items-center justify-between border border-line rounded-[20px] px-2.5 py-2.5 bg-white">
      <Btn d={-step} label="Kurangi">−</Btn>
      <span className="text-[22px] font-extrabold tracking-tight">{format(value)}</span>
      <Btn d={step} label="Tambah">+</Btn>
    </div>
  )
}
