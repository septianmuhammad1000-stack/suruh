// E2E test: jalankan `npm run build` dulu, lalu `npm run test:e2e`
import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const OUT = process.env.SHOTS || './e2e-shots'
mkdirSync(OUT, { recursive: true })
const URL = 'http://localhost:4173'
const srv = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], { stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 2500))

const results = []
const ok = (name, cond, extra = '') => { results.push([cond, name, extra]); console.log(cond ? 'PASS' : 'FAIL', name, extra) }
const errors = []
const browser = await chromium.launch()
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } })
  const page = await ctx.newPage()
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(`[${m.type()}] ${m.text()}`) })
  page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message))
  const shot = async (n) => { await page.waitForTimeout(500); return page.screenshot({ path: `${OUT}/${n}.png` }) }
  const see = async (text, t = 15000) => { await page.getByText(text, { exact: false }).first().waitFor({ timeout: t }) }
  const click = (name) => page.getByRole('button', { name }).first().click()

  // Landing
  await page.goto(URL + '/'); await see('Ada urusan kecil? SURUH aja.')
  ok('landing: judul & tagline', (await page.title()).includes('SURUH'))
  await shot('01-landing')
  await page.getByTestId('cta-demo').first().click(); await page.waitForURL('**/demo')
  ok('CTA Coba SURUH -> /demo', true)
  // Splash -> Home
  await shot('02-splash')
  await page.getByRole('button', { name: /Masuk ke aplikasi/ }).click(); await see('Halo, Hildan')
  await shot('03-home')
  // Locked
  await page.getByRole('button', { name: 'Notifikasi' }).click(); await see('Segera Hadir')
  ok('fitur terkunci menampilkan modal', true); await shot('03b-locked'); await click('Mengerti')

  // Preview Helper (terkunci)
  await page.getByRole('button', { name: 'Ganti peran' }).click(); await page.getByRole('button', { name: /Mitra \/ Helper/ }).click()
  await see('PREVIEW'); await page.getByRole('button', { name: /Tugas Tersedia/ }).click(); await see('Segera Hadir')
  ok('preview Helper + fitur terkunci', true); await click('Mengerti')
  await page.getByRole('button', { name: 'Ganti peran' }).click(); await page.getByRole('button', { name: /^Requester/ }).click(); await see('Halo, Hildan')

  // Feature 1
  await page.getByTestId('buat-suruh').click(); await see('Pilih Jenis Bantuan'); await shot('04-buat')
  await page.getByTestId('lanjut-buat').click(); await see('Detail Barang')
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64')
  await page.getByTestId('photo-input').setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: png })
  await page.getByAltText('Foto referensi').waitFor(); ok('upload foto referensi', true); await shot('05-detail')
  await page.getByTestId('lanjut-detail').click(); await see('Budget Barang'); await shot('06-budget')
  await page.getByTestId('lanjut-budget').click(); await see('Lokasi & Waktu')
  await page.getByTestId('pick-time').click(); await page.getByRole('button', { name: 'Dalam 2 jam' }).click()
  await page.getByTestId('lanjut-lokasi').click(); await see('Estimasi Fee untuk Helper')
  await page.getByRole('button', { name: 'Tambah' }).click(); await shot('07-fee')
  await page.getByTestId('lanjut-fee').click(); await see('Rincian Pembayaran')
  const total = await page.getByTestId('total').innerText()
  ok('total = 120.000+30.000+5.000+2.500', total.replace(/\s/g, '') === 'Rp157.500', total); await shot('08-konfirmasi')
  await page.getByTestId('bayar').click(); await see('Memproses pembayaran'); await see('Pembayaran Berhasil!'); await shot('09-paid')
  await page.getByTestId('lihat-status').click(); await see('Mencari Helper'); await shot('10-searching')
  await see('Helper Ditemukan!'); ok('Helper ditemukan', true); await shot('11-found')

  // Feature 2
  await page.getByTestId('lacak').click(); await see('Tracking Pengerjaan'); await shot('12-tracking')
  await see('Lihat Harga Barang', 20000); await shot('13-tracking-harga')
  await page.getByTestId('lihat-harga').click(); await see('Persetujuan Harga')
  ok('selisih harga 30.000', (await page.getByTestId('selisih').innerText()).replace(/\s/g, '') === '+Rp30.000'); await shot('14-price')
  await page.getByTestId('setujui').click(); await see('Lihat Bukti Pembelian', 20000)
  await page.getByTestId('lihat-bukti').click(); await see('Detail Pembelian'); await shot('15-proof')
  await page.getByTestId('proof-lanjut').click(); await see('Konfirmasi Barang Diterima', 20000)
  await page.getByTestId('konfirmasi-terima').click(); await see('Barang sudah diterima?'); await shot('16-received')
  await page.getByTestId('ya-diterima').click(); await see('Pesanan Selesai!')
  await page.getByRole('radio', { name: '4 bintang' }).click()
  await page.getByLabel('Review').fill('Cepat dan sesuai permintaan.')
  await shot('17-rating'); await page.getByTestId('kirim-review').click(); await see('Kembali ke Beranda')
  ok('rating terkirim', true)
  await page.getByTestId('ke-beranda').click(); await see('Halo, Hildan')
  await page.getByRole('button', { name: /Pesanan/ }).last().click(); await see('Riwayat')
  ok('pesanan selesai masuk riwayat', (await page.getByTestId('order-item').count()) === 1); await shot('18-orders')

  // Persistensi localStorage
  await page.reload(); await page.getByRole('button', { name: /Masuk ke aplikasi/ }).click(); await page.getByRole('button', { name: /Pesanan/ }).last().click()
  ok('riwayat bertahan setelah reload', (await page.getByTestId('order-item').count()) === 1)

  // Cancel path + helper cancel
  await page.getByRole('button', { name: /Beranda/ }).last().click()
  await page.getByTestId('buat-suruh').click(); await page.getByTestId('lanjut-buat').click(); await page.getByTestId('lanjut-detail').click()
  await page.getByTestId('lanjut-budget').click(); await page.getByTestId('lanjut-lokasi').click(); await page.getByTestId('lanjut-fee').click()
  await page.getByTestId('bayar').click(); await see('Pembayaran Berhasil!'); await page.getByTestId('lihat-status').click(); await see('Helper Ditemukan!')
  await page.getByTestId('lacak').click(); await see('Tracking Pengerjaan')
  await page.getByTestId('helper-cancel').click(); await see('Mencari Helper'); await see('Helper Ditemukan!')
  ok('helper membatalkan -> cari ulang -> ditemukan', await page.getByText('Dimas P.').first().isVisible())
  await page.getByTestId('lacak').click(); await page.getByTestId('batalkan').click(); await page.getByTestId('ya-batalkan').click()
  await see('Pesanan Dibatalkan'); ok('batalkan pesanan', true); await shot('19-cancelled')

  // Mobile
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  const mp = await m.newPage()
  mp.on('pageerror', (e) => errors.push('[mobile pageerror] ' + e.message))
  mp.on('console', (x) => { if (x.type() === 'error') errors.push('[mobile error] ' + x.text()) })
  for (const path of ['/', '/demo']) {
    await mp.goto(URL + path); await mp.waitForTimeout(600)
    const over = await mp.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)
    ok(`mobile ${path}: tanpa horizontal scroll`, !over)
    await mp.screenshot({ path: `${OUT}/m-${path === '/' ? 'landing' : 'demo-splash'}.png` })
  }
  await mp.getByRole('button', { name: /Masuk ke aplikasi/ }).click(); await mp.getByTestId('buat-suruh').waitFor()
  await mp.screenshot({ path: `${OUT}/m-home.png` })
  await mp.getByTestId('buat-suruh').click(); await mp.getByTestId('lanjut-buat').click(); await mp.getByTestId('lanjut-detail').click()
  await mp.getByTestId('lanjut-budget').click(); await mp.getByTestId('lanjut-lokasi').click(); await mp.getByTestId('lanjut-fee').click()
  await mp.getByTestId('bayar').waitFor()
  const btn = await mp.getByTestId('bayar').boundingBox()
  ok('mobile: tombol bayar di dalam layar', btn && btn.y + btn.height <= 844 && btn.x >= 0 && btn.x + btn.width <= 390, JSON.stringify(btn))
  await mp.screenshot({ path: `${OUT}/m-konfirmasi.png` })

  // Tablet
  const t = await browser.newContext({ viewport: { width: 820, height: 1000 } }); const tp = await t.newPage()
  await tp.goto(URL + '/demo'); await tp.getByRole('button', { name: /Masuk ke aplikasi/ }).click(); await tp.waitForTimeout(500)
  ok('tablet: tanpa horizontal scroll', !(await tp.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)))
  await tp.screenshot({ path: `${OUT}/t-demo.png` })
} catch (e) {
  ok('exception', false, e.message.split('\n')[0])
} finally {
  const realErrors = errors.filter((e) => !/favicon/i.test(e))
  ok('tanpa console error/warning', realErrors.length === 0, realErrors.slice(0, 5).join(' | '))
  await browser.close(); srv.kill()
  const fail = results.filter((r) => !r[0]).length
  console.log(`\n${results.length - fail}/${results.length} lulus`)
  process.exit(fail ? 1 : 0)
}
