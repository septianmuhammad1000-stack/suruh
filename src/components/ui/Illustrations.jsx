export function Avatar({ size = 48, online = false, ring = false }) {
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48" width={size} height={size} className={ring ? 'rounded-full ring-2 ring-white shadow' : 'rounded-full'} aria-hidden>
        <rect width="48" height="48" fill="#e5e7eb" />
        <circle cx="24" cy="19" r="8" fill="#9ca3af" />
        <path d="M6 48c0-11 8-17 18-17s18 6 18 17z" fill="#9ca3af" />
      </svg>
      {online && <span className="absolute right-0 bottom-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white" />}
    </span>
  )
}

export function SuccessBurst({ size = 100 }) {
  return (
    <div className="relative grid place-items-center anim-pop" style={{ width: size + 40, height: size + 30 }} aria-hidden>
      <span className="absolute rounded-full bg-emerald-500/20 blur-xl" style={{ width: size, height: size }} />
      <span className="relative grid place-items-center rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/30" style={{ width: size, height: size }}>
        <svg viewBox="0 0 24 24" width={size * 0.5} height={size * 0.5} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </span>
      <i className="absolute w-1.5 h-4 rounded bg-blue-500 -rotate-45" style={{ left: 18, top: 6 }} />
      <i className="absolute w-2 h-2 rounded-full bg-blue-400" style={{ left: '50%', top: 0 }} />
      <i className="absolute w-1.5 h-4 rounded bg-amber-400 rotate-[75deg]" style={{ right: 10, top: 10 }} />
      <i className="absolute w-1.5 h-4 rounded bg-orange-400 rotate-45" style={{ left: 14, bottom: 12 }} />
      <i className="absolute w-1.5 h-4 rounded bg-yellow-400 -rotate-12" style={{ right: 22, bottom: 6 }} />
    </div>
  )
}

export function BookPhoto({ title = 'MANAJEMEN SUMBER DAYA MANUSIA', className = '' }) {
  return (
    <div className={`rounded-2xl bg-[#101426] p-2 ${className}`} role="img" aria-label="Foto barang: buku">
      <div className="rounded-xl bg-[#1e3fae] h-full min-h-[120px] flex flex-col items-center justify-between py-3 px-2 relative">
        <span className="self-end w-3 h-3 rounded-sm bg-[#d6a73a]" />
        <p className="text-white text-[9px] font-extrabold text-center leading-tight tracking-wide">{title.split(' ').reduce((a, w, i) => a + (i === 1 || i === 3 ? '\n' : i ? ' ' : '') + w, '')}</p>
        <span className="flex gap-1.5 text-[#e8b93e]">{[0, 1, 2].map((i) => <i key={i} className="w-1.5 h-1.5 rounded-full bg-current block" />)}</span>
      </div>
    </div>
  )
}

export function ReceiptPhoto({ price = 150000, date = '', className = '' }) {
  const rp = (n) => 'Rp ' + n.toLocaleString('id-ID')
  const bars = [3,1,2,1,3,2,1,1,3,1,2,3,1,2,1,3,1,1,2,3,1,2,1,3,2,1,1,3,1,2]
  return (
    <div className={`rounded-2xl bg-[#fdf8ee] border border-[#f0dfb8] p-2.5 text-center ${className}`} role="img" aria-label="Foto struk pembelian">
      <p className="text-[11px] font-bold text-ink">Gramedia</p>
      <p className="text-[7px] text-muted mb-1">Mall Taman Anggrek</p>
      <div className="border-t border-dashed border-stone-300 my-1" />
      <div className="font-mono text-[6.5px] text-left text-stone-600 leading-[1.5]">
        <p>No. Transaksi &nbsp;: GM-874321</p>
        <p>Tanggal &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {date}</p>
      </div>
      <div className="border-t border-dashed border-stone-300 my-1" />
      <div className="font-mono text-[6.5px] text-stone-700 flex justify-between"><span>Manajemen SDM</span><span>{rp(price)}</span></div>
      <div className="border-t border-stone-400 my-1" />
      <div className="font-mono text-[6.5px] font-bold text-stone-800 flex justify-between"><span>Total</span><span>{rp(price)}</span></div>
      <div className="flex items-stretch justify-center gap-[1.5px] h-6 mt-2">
        {bars.map((b, i) => <i key={i} className="bg-stone-800 block" style={{ width: b }} />)}
      </div>
    </div>
  )
}
