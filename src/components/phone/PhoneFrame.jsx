import { useEffect, useState } from 'react'

function StatusBar({ light }) {
  const c = light ? '#fff' : '#0f172a'
  return (
    <div className="hidden sm:flex absolute top-0 inset-x-0 z-30 h-[50px] items-end justify-between px-9 pb-1 pointer-events-none" style={{ color: c }}>
      <span className="text-[15px] font-bold tracking-tight">9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="18" height="12" viewBox="0 0 18 12" fill={c}><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M1.5 4.2a10 10 0 0 1 14 0"/><path d="M4 7a6.5 6.5 0 0 1 9 0"/><circle cx="8.5" cy="10" r="1" fill={c} stroke="none"/></svg>
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x=".5" y=".5" width="22" height="11" rx="3.5" stroke={c} opacity=".5"/><rect x="2" y="2" width="19" height="8" rx="2" fill={c}/><rect x="24" y="4" width="1.8" height="4" rx=".9" fill={c} opacity=".5"/></svg>
      </span>
    </div>
  )
}

export const SCREEN_W = 393
export const SCREEN_H = 852
const PAD = 11

/** Frame smartphone (>= 640px). Di layar kecil aplikasi tampil full-screen tanpa frame. */
export default function PhoneFrame({ children, light = false, forceFrame = false, fixedScale = null }) {
  const [scale, setScale] = useState(1)
  const [framed, setFramed] = useState(true)
  useEffect(() => {
    const fit = () => {
      const f = forceFrame || window.innerWidth >= 640
      setFramed(f)
      const avail = window.innerHeight - (forceFrame ? 0 : 48 + 28)
      setScale(fixedScale ?? (f ? Math.min(1, Math.max(0.55, avail / (SCREEN_H + PAD * 2))) : 1))
    }
    fit(); window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  if (!framed) return <div className="relative w-full h-full bg-white overflow-hidden">{children}</div>

  const w = SCREEN_W + PAD * 2, h = SCREEN_H + PAD * 2
  return (
    <div style={{ width: w * scale, height: h * scale }} className="shrink-0">
      <div style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: 'top left', padding: PAD }}
        className="rounded-[58px] bg-[#0e1014] shadow-[0_40px_80px_-20px_rgba(2,11,51,.65),0_0_0_2px_#2b2f38_inset]">
        <div className="relative w-full h-full rounded-[47px] overflow-hidden bg-white">
          <StatusBar light={light} />
          {children}
          <span className="absolute z-30 top-[11px] left-1/2 -translate-x-1/2 w-[112px] h-[32px] rounded-full bg-black pointer-events-none" />
          <span className="absolute z-30 bottom-[8px] left-1/2 -translate-x-1/2 w-[134px] h-[5px] rounded-full bg-black/90 pointer-events-none" />
        </div>
      </div>
    </div>
  )
}
