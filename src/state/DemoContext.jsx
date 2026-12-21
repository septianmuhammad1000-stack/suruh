import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { COSTS, DEFAULT_DRAFT, HELPERS, storePrice } from '../data/mock'

const Ctx = createContext(null)
const KEY = 'suruh-demo-v1'

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} }
}
function save(orders) {
  try { localStorage.setItem(KEY, JSON.stringify({ orders })) } catch { /* abaikan */ }
}

export const totalOf = (o) => o.budget + o.fee + COSTS.travel + COSTS.service

export function DemoProvider({ children }) {
  const saved = useRef(load()).current
  const [stack, setStack] = useState([{ name: 'splash' }])
  const [orders, setOrders] = useState(saved.orders || [])
  const [draft, setDraftState] = useState(DEFAULT_DRAFT)
  const [photo, setPhoto] = useState(null) // object URL foto referensi (tidak disimpan)
  const [role, setRole] = useState('requester')
  const [locked, setLocked] = useState(null)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef()

  useEffect(() => save(orders), [orders])

  const current = stack[stack.length - 1]
  const go = useCallback((name, params = {}) => setStack((s) => [...s, { name, params }]), [])
  const back = useCallback(() => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)), [])
  const replace = useCallback((name, params = {}) => setStack((s) => [...s.slice(0, -1), { name, params }]), [])
  const resetTo = useCallback((name, params = {}) => setStack([{ name, params }]), [])

  const setDraft = useCallback((patch) => setDraftState((d) => ({ ...d, ...patch })), [])
  const lock = useCallback((feature) => setLocked(feature || 'Fitur ini'), [])
  const showToast = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const createOrder = useCallback(() => {
    const id = 'SRH-' + Math.floor(1000 + Math.random() * 9000)
    const o = {
      id, type: 'beli', status: 'searching', stage: 0, helperId: HELPERS[0].id,
      createdAt: Date.now(), priceApproved: false,
      description: draft.description, itemName: draft.itemName, qty: draft.qty,
      alternative: draft.alternative, budget: draft.budget, location: draft.location,
      time: draft.time, fee: draft.fee, payMethod: draft.payMethod,
      actualPrice: storePrice(draft.budget), rating: 0, review: '',
    }
    setOrders((os) => [o, ...os])
    return id
  }, [draft])

  const patchOrder = useCallback((id, patch) =>
    setOrders((os) => os.map((o) => (o.id === id ? { ...o, ...(typeof patch === 'function' ? patch(o) : patch) } : o))), [])

  const resetDemo = useCallback(() => {
    try { localStorage.removeItem(KEY) } catch { /* abaikan */ }
    setOrders([]); setDraftState(DEFAULT_DRAFT); setPhoto(null); setRole('requester')
    setLocked(null); setToast(null); setStack([{ name: 'home' }])
  }, [])

  const activeOrder = orders.find((o) => o.status === 'searching' || o.status === 'active') || null
  const value = useMemo(() => ({
    screen: current, canBack: stack.length > 1, go, back, replace, resetTo,
    orders, activeOrder, createOrder, patchOrder,
    draft, setDraft, photo, setPhoto, role, setRole,
    locked, lock, closeLock: () => setLocked(null), toast, showToast, resetDemo,
  }), [current, stack.length, go, back, replace, resetTo, orders, activeOrder, createOrder, patchOrder, draft, setDraft, photo, role, locked, lock, toast, showToast, resetDemo])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useDemo = () => useContext(Ctx)
