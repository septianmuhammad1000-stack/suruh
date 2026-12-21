import { Link } from 'react-router-dom'
import { ArrowRight, Check, ClipboardList, MapPin, Receipt, ShieldCheck, Star, Lock, Zap, Users, Clock } from 'lucide-react'
import { DemoProvider } from '../state/DemoContext'
import PhoneFrame from '../components/phone/PhoneFrame'
import Home from '../screens/Home'
import { CATEGORIES } from '../data/mock'
import { CategoryIcon } from '../components/ui/Icons'

const CTA = ({ className = '' }) => (
  <Link to="/demo" data-testid="cta-demo" className={`inline-flex items-center gap-2 rounded-full bg-white text-brand font-bold px-7 py-3.5 text-[15px] shadow-[0_14px_30px_-12px_rgba(2,11,51,.6)] hover:-translate-y-0.5 transition ${className}`}>
    Coba SURUH <ArrowRight size={18} />
  </Link>
)

const STEPS = [
  [ClipboardList, 'Buat SURUH', 'Pilih jenis bantuan, isi detail barang, budget, lokasi, dan fee untuk Helper.'],
  [MapPin, 'Helper Ditemukan', 'Pesananmu dicocokkan dengan Helper terverifikasi yang siap mengerjakan.'],
  [Clock, 'Lacak Progres', 'Pantau tiap tahap pengerjaan dan setujui bila ada perbedaan harga.'],
  [Receipt, 'Lihat Bukti', 'Helper mengirim foto barang dan struk sebagai bukti pembelian.'],
  [Star, 'Konfirmasi & Rating', 'Konfirmasi barang diterima, lalu beri rating untuk Helper.'],
]

export default function Landing() {
  return (
    <div className="font-app text-ink bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden text-white" style={{ background: "#0d3fb8 url('/assets/hero-bg.jpg') center/cover" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-[#07175f]/70 via-transparent to-transparent" />
        <nav className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-6 flex items-center gap-6" aria-label="Navigasi utama">
          <Link to="/" aria-label="SURUH"><img src="/assets/suruh-logo-white.png" alt="SURUH" className="h-9" /></Link>
          <div className="hidden md:flex gap-6 ml-auto text-[14px] font-semibold text-white/85">
            <a href="#tentang" className="hover:text-white">Tentang</a><a href="#cara-kerja" className="hover:text-white">Cara Kerja</a><a href="#layanan" className="hover:text-white">Layanan</a>
          </div>
          <Link to="/demo" className="ml-auto md:ml-4 text-[13.5px] font-bold border border-white/60 rounded-full px-5 py-2 hover:bg-white hover:text-brand transition">Coba SURUH</Link>
        </nav>
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 grid md:grid-cols-[1.05fr_.95fr] gap-10 items-center">
          <div>
            <span className="inline-block text-[12px] font-bold tracking-wide bg-white/15 border border-white/25 rounded-full px-3.5 py-1.5">PROTOTYPE · Platform micro-task</span>
            <h1 className="font-display font-bold text-[44px] sm:text-[64px] leading-[1.05] mt-5">SURUH</h1>
            <p className="font-display font-semibold text-[22px] sm:text-[28px] text-blue-100 mt-2 italic">“Ada urusan kecil? SURUH aja.”</p>
            <p className="mt-5 text-[16px] leading-relaxed text-blue-50/90 max-w-[520px]">Platform yang membantu menghubungkan kebutuhan pengguna dengan Helper yang dapat membantu menyelesaikannya.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4"><CTA /><a href="#cara-kerja" className="text-[14px] font-semibold text-white/90 underline underline-offset-4">Lihat cara kerja</a></div>
          </div>
          <div className="hidden sm:flex justify-center md:justify-end" aria-hidden="true">
            <div className="pointer-events-none select-none" inert="">
              <DemoProvider><PhoneFrame forceFrame fixedScale={0.82}><div className="font-app text-ink w-full h-full"><Home /></div></PhoneFrame></DemoProvider>
            </div>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section id="tentang" className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <h2 className="font-display font-bold text-[30px] text-navy">Apa itu <span className="text-brand">SURUH</span>?</h2>
        <p className="mt-3 text-[16px] text-slate-600 max-w-2xl leading-relaxed">SURUH adalah platform peer-to-peer micro-task yang mempertemukan <b>Requester</b> yang membutuhkan bantuan dengan <b>Helper</b> yang bersedia mengerjakan tugas kecil sehari-hari.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-5">
          {[[Clock, 'Masalah', 'Banyak urusan kecil — membeli barang, mengambil paket, mengantar dokumen — memakan waktu dan tenaga, dan tidak semua orang sempat menyelesaikannya sendiri.'],
            [Users, 'Solusi', 'Requester mendelegasikan urusan kecil, Helper terverifikasi mengerjakannya, dengan bukti pengerjaan dan konfirmasi di setiap tugas.'],
            [Zap, 'Manfaat', 'Requester lebih praktis dan hemat waktu; Helper memanfaatkan waktu luangnya untuk memperoleh penghasilan.']].map(([I, t, p]) => (
            <article key={t} className="rounded-3xl border border-brand-line bg-brand-soft/60 p-6">
              <span className="w-12 h-12 rounded-2xl bg-brand text-white grid place-items-center"><I size={22} /></span>
              <h3 className="font-bold text-[18px] mt-4 text-navy">{t}</h3><p className="text-[14px] text-slate-600 mt-2 leading-relaxed">{p}</p>
            </article>))}
        </div>
      </section>

      {/* CARA KERJA */}
      <section id="cara-kerja" className="bg-gradient-to-b from-white to-brand-soft py-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <h2 className="font-display font-bold text-[30px] text-navy">Cara kerja</h2>
          <p className="mt-2 text-slate-600">Lima langkah dari permintaan sampai selesai — semuanya bisa kamu coba di demo.</p>
          <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STEPS.map(([I, t, p], i) => (
              <li key={t} className="bg-white rounded-3xl border border-line p-5 shadow-sm">
                <span className="flex items-center gap-3"><span className="w-9 h-9 rounded-full bg-navy text-white font-bold grid place-items-center text-[14px]">{i + 1}</span><I size={20} className="text-brand" /></span>
                <h3 className="font-bold mt-3 text-[15.5px]">{t}</h3><p className="text-[13px] text-slate-600 mt-1.5 leading-snug">{p}</p>
              </li>))}
          </ol>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="layanan" className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <h2 className="font-display font-bold text-[30px] text-navy">Jenis bantuan</h2>
        <p className="mt-2 text-slate-600 max-w-2xl">Prototype ini mengaktifkan kategori <b>Beli</b>. Kategori lain sudah dirancang dan akan hadir pada pengembangan berikutnya.</p>
        <ul className="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-4">
          {CATEGORIES.map((c) => (
            <li key={c.id} className={`rounded-3xl border p-5 flex flex-col items-center gap-3 text-center ${c.active ? 'border-brand bg-brand-soft/70' : 'border-line bg-white'}`}>
              <CategoryIcon id={c.id} box={60} radius={20} size={26} />
              <b className="text-[16px]">{c.label}</b>
              {c.active ? <span className="text-[11px] font-bold text-white bg-brand rounded-full px-3 py-1 inline-flex items-center gap-1"><Check size={12} /> Aktif di demo</span>
                : <span className="text-[11px] font-bold text-slate-500 bg-slate-100 rounded-full px-3 py-1 inline-flex items-center gap-1"><Lock size={11} /> Segera hadir</span>}
            </li>))}
        </ul>
        <div className="mt-8 rounded-3xl bg-slate-50 border border-line p-5 flex gap-4 items-start text-[14px] text-slate-600 leading-relaxed">
          <ShieldCheck className="text-brand shrink-0 mt-0.5" />
          <p><b className="text-ink">Catatan prototype.</b> Website ini adalah demonstrasi awal SURUH. Pembayaran, pencocokan Helper, dan progres pesanan disimulasikan menggunakan data contoh — bukan transaksi sungguhan atau pelacakan real-time.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="text-white text-center py-16 px-5" style={{ background: "#0d3fb8 url('/assets/hero-bg.jpg') center/cover" }}>
        <h2 className="font-display font-bold text-[30px] sm:text-[38px]">Ada urusan kecil? SURUH aja.</h2>
        <p className="mt-3 text-blue-100">Coba alur Buat SURUH sampai rating dalam beberapa menit.</p>
        <div className="mt-7"><CTA /></div>
      </section>

      <footer className="bg-[#07175f] text-blue-100/90 text-[13px] py-8 px-5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-x-8 gap-y-2 items-center">
          <img src="/assets/suruh-logo-white.png" alt="SURUH" className="h-7" />
          <span>Created by SURUH Team</span><span>Contact: [placeholder]</span>
          <span className="sm:ml-auto text-blue-200/70">© 2026 SURUH · Prototype</span>
        </div>
      </footer>
    </div>
  )
}
