import { useEffect } from 'react'
import { useDemo } from '../state/DemoContext'

export default function Splash() {
  const { resetTo } = useDemo()
  useEffect(() => { const t = setTimeout(() => resetTo('home'), 2400); return () => clearTimeout(t) }, [resetTo])
  return (
    <button onClick={() => resetTo('home')} aria-label="Masuk ke aplikasi SURUH"
      className="absolute inset-0 w-full h-full border-0 text-left overflow-hidden" style={{ background: 'linear-gradient(180deg,#3553d6 0%,#3a58d8 60%,#3b5bdb 100%)' }}>
      <div className="absolute inset-0 grid place-items-center">
        <img src="/assets/suruh-logo-white.png" alt="SURUH" className="w-[230px] anim-pop" />
      </div>
      <svg className="absolute bottom-0 inset-x-0 w-full" viewBox="0 0 393 300" preserveAspectRatio="none" height="300" aria-hidden>
        <path d="M0 250 C60 270 110 240 170 190 C240 130 310 60 393 40 V300 H0Z" fill="#5a8cf7" />
        <path d="M0 270 C90 280 190 230 270 185 C320 158 360 140 393 133 V300 H0Z" fill="#6c9bf9" opacity=".9" />
        <path d="M0 215 C40 225 80 250 120 262 C60 268 20 262 0 258Z" fill="#5f8ff6" />
      </svg>
      <p className="absolute bottom-14 sm:bottom-16 inset-x-0 text-center text-[11px] text-white/70 font-semibold tracking-wide">Ketuk untuk mulai</p>
    </button>
  )
}
