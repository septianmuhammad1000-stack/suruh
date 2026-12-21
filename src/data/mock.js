// Semua data dummy prototype SURUH ada di sini - mudah diganti.
export const USER = { name: 'Hildan' }

export const HELPERS = [
  { id: 'rafi', name: 'Rafi A.', rating: 4.9, tasks: 128, verified: true, distance: '±1,2 km' },
  { id: 'dimas', name: 'Dimas P.', rating: 4.8, tasks: 96, verified: true, distance: '±1,8 km' },
]

export const CATEGORIES = [
  { id: 'beli', label: 'Beli', active: true },
  { id: 'ambil', label: 'Ambil', active: false },
  { id: 'antar', label: 'Antar', active: false },
  { id: 'urus', label: 'Urus', active: false },
  { id: 'bantu', label: 'Bantu', active: false },
]

export const LOCATIONS = [
  { name: 'Gramedia – Mall Taman Anggrek', hint: 'Lokasi pembelian barang', short: 'Gramedia – Taman Anggrek' },
  { name: 'Gramedia – Central Park', hint: 'Lokasi pembelian barang', short: 'Gramedia – Central Park' },
  { name: 'Gramedia – Grand Indonesia', hint: 'Lokasi pembelian barang', short: 'Gramedia – Grand Indonesia' },
]

export const TIMES = ['Sekarang (± 1 jam)', 'Dalam 2 jam', 'Hari ini, sore']

export const PAYMENT_METHODS = ['GoPay', 'OVO', 'DANA', 'ShopeePay']

export const FEE = { min: 10000, max: 100000, step: 5000, default: 25000 }
export const COSTS = { travel: 5000, service: 2500 }
export const DEFAULT_DRAFT = {
  description: 'Belikan buku “Manajemen SDM” di Gramedia Taman Anggrek.',
  itemName: 'Manajemen SDM',
  qty: 1,
  alternative: true,
  budget: 120000,
  location: LOCATIONS[0].name,
  time: TIMES[0],
  fee: FEE.default,
  payMethod: 'E-Wallet',
}

// Harga di toko (simulasi): 25% di atas budget, dibulatkan ke seribu -> memicu "persetujuan harga"
export const storePrice = (budget) => Math.round((budget * 1.25) / 1000) * 1000

export const STEPS = [
  { id: 0, label: 'Pesanan dibuat' },
  { id: 1, label: 'Helper ditemukan' },
  { id: 2, label: 'Menuju lokasi', note: 'Helper sedang menuju lokasi toko.' },
  { id: 3, label: 'Mencari barang', note: 'Helper sedang mencari barang di toko.' },
  { id: 4, label: 'Menunggu persetujuan harga', note: 'Harga barang berbeda dari budget' },
  { id: 5, label: 'Membeli', note: 'Helper sedang membeli barangmu.' },
  { id: 6, label: 'Mengirim bukti', note: 'Helper mengirim foto barang dan struk.' },
  { id: 7, label: 'Mengantar', note: 'Helper sedang mengantar barang kepadamu.' },
  { id: 8, label: 'Menunggu penerimaan', note: 'Menunggu konfirmasi dari kamu.' },
  { id: 9, label: 'Selesai', note: 'Pesanan selesai.' },
]
export const AUTO_STAGES = [2, 3, 5, 7] // maju otomatis (simulasi)
export const STEP_MS = 2600
