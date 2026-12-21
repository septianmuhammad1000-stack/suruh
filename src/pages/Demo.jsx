import { Link } from 'react-router-dom'
import { Check, Lock, RotateCcw, Home as HomeIcon } from 'lucide-react'
import { DemoProvider, useDemo } from '../state/DemoContext'
import PhoneFrame from '../components/phone/PhoneFrame'
import { LockedModal, Toast, Logo } from '../components/ui/Kit'
import Splash from '../screens/Splash'
import Home from '../screens/Home'
import HelperHome from '../screens/HelperHome'
import { BuatSuruh, DetailBarang, BudgetBarang, LokasiWaktu, FeeHelper, Konfirmasi } from '../screens/Request'
import { Paying, Paid, Searching, Found } from '../screens/Flow'
import { Tracking, Price, Proof, Received, Rating, Orders, Cancelled } from '../screens/Tracking'

const SCREENS = {
  splash: Splash, home: Home, helperHome: HelperHome, orders: Orders,
  buat: BuatSuruh, detail: DetailBarang, budget: BudgetBarang, lokasi: LokasiWaktu, fee: FeeHelper, konfirmasi: Konfirmasi,
  paying: Paying, paid: Paid, searching: Searching, found: Found,
  tracking: Tracking, price: Price, proof: Proof, received: Received, rating: Rating, cancelled: Cancelled,
}

function Guide() {
  const { orders, resetDemo } = useDemo()
  const f1 = orders.length > 0
  const f2 = orders.some((o) => o.status === 'completed')
  const Item = ({ ok, title, sub }) => (
    <li className="flex gap-3 items-start"><span className={`mt-0.5 w-6 h-6 rounded-full grid place-items-center shrink-0 ${ok ? 'bg-ok text-white' : 'bg-white border-2 border-brand-line text-brand'}`}>{ok ? <Check size={14} strokeWidth={3.5} /> : <i className="w-1.5 h-1.5 rounded-full bg-brand" />}</span>
      <span><b className="block text-[14px]">{title}</b><span className="text-[12.5px] text-muted leading-snug">{sub}</span></span></li>
  )
  return (
    <aside className="hidden lg:block w-[360px] shrink-0 self-center" aria-label="Panduan demo">
      <h1 className="font-display font-bold text-[32px] leading-tight text-navy">Coba SURUH</h1>
      <p className="text-[14px] text-slate-600 mt-2 leading-relaxed">Prototype interaktif SURUH. Klik di dalam layar smartphone seperti memakai aplikasinya. Data yang tampil adalah data contoh.</p>
      <h2 className="mt-6 mb-3 text-[12px] font-extrabold uppercase tracking-wider text-brand">Dua fitur aktif</h2>
      <ul className="flex flex-col gap-3.5">
        <Item ok={f1} title="1. Buat SURUH (Beli)" sub="Beranda → Buat SURUH → isi detail, budget, lokasi, fee → Konfirmasi & Bayar." />
        <Item ok={f2} title="2. Tracking & Konfirmasi" sub="Lacak progres, setujui harga, lihat bukti pembelian, konfirmasi barang diterima, beri rating." />
      </ul>
      <div className="mt-6 rounded-2xl bg-white/70 border border-brand-line p-4 text-[12.5px] text-slate-600 leading-snug flex gap-3">
        <Lock size={18} className="text-brand shrink-0 mt-0.5" />
        <span><b className="text-ink">Fitur terkunci:</b> SURUH Nanti, kategori Ambil/Antar/Urus/Bantu, chat, profil, notifikasi, dan tampilan Helper hanya preview. Menekannya menampilkan pesan “Segera Hadir”.</span>
      </div>
      <p className="mt-4 text-[11.5px] text-slate-500 leading-snug">Pembayaran, pencocokan Helper, dan progres pesanan pada demo ini adalah simulasi — bukan transaksi atau pelacakan real-time.</p>
      <button onClick={resetDemo} className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-brand border border-brand-line bg-white rounded-full px-4 py-2 hover:bg-brand-soft"><RotateCcw size={15} /> Reset demo</button>
    </aside>
  )
}

function Stage() {
  const { screen } = useDemo()
  const S = SCREENS[screen.name] || Home
  return (
    <div className="relative w-full h-full font-app text-ink">
      <S key={screen.name} />
      <LockedModal /><Toast />
    </div>
  )
}

function Bar() {
  const { resetDemo } = useDemo()
  return (
    <header className="h-12 shrink-0 px-4 sm:px-8 flex items-center gap-3 bg-white/85 backdrop-blur border-b border-brand-line/60">
      <Link to="/" aria-label="Kembali ke halaman utama SURUH"><Logo className="h-7" /></Link>
      <span className="text-[11px] font-bold text-brand bg-brand-soft rounded-full px-2.5 py-1">PROTOTYPE</span>
      <div className="ml-auto flex items-center gap-2">
        <Link to="/" className="text-[12.5px] font-semibold text-slate-600 hover:text-brand inline-flex items-center gap-1.5 px-2 py-1"><HomeIcon size={15} /><span className="hidden sm:inline">Halaman utama</span></Link>
        <button onClick={resetDemo} className="lg:hidden text-[12.5px] font-semibold text-brand inline-flex items-center gap-1.5 px-2 py-1"><RotateCcw size={15} />Reset</button>
      </div>
    </header>
  )
}

function Body() {
  const { screen } = useDemo()
  return (
    <div className="h-[100dvh] flex flex-col" style={{ background: 'linear-gradient(135deg,#fff 0%,#e9f1ff 55%,#d5e5ff 100%)' }}>
      <Bar />
      <main className="flex-1 min-h-0 sm:flex sm:items-center sm:justify-center sm:gap-16 sm:px-8">
        <Guide />
        <div className="h-full w-full sm:h-auto sm:w-auto">
          <PhoneFrame light={screen.name === 'splash'}><Stage /></PhoneFrame>
        </div>
      </main>
    </div>
  )
}

export default function Demo() {
  return <DemoProvider><Body /></DemoProvider>
}
