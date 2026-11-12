import { useEffect, useState } from 'react'

// Mengembalikan [sedangTerlihat, pernahTerlihat]. Dipakai untuk menjeda canvas yang di luar layar.
export function useInView(ref, rootMargin = '200px') {
  const [inView, setInView] = useState(false)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setSeen(true)
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin])
  return [inView, seen]
}
