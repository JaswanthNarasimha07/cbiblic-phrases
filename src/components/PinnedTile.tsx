import React, { useCallback, useEffect, useState } from 'react'
import type { VerseTile } from '../types'

const API_BASE = 'https://labs.bible.org/api/?type=json'

async function getSpecific(passage: string): Promise<VerseTile> {
  const res = await fetch(`${API_BASE}&passage=${encodeURIComponent(passage)}`)
  const arr = await res.json()
  const v = arr[0]
  const ref = `${v.bookname} ${v.chapter}:${v.verse}`
  return { ref, text: v.text.trim() }
}

type Props = {
  initialRef: string
  onChange?: (tile: VerseTile) => void
}

export default function PinnedTile({ initialRef, onChange }: Props) {
  const [input, setInput] = useState(initialRef)
  const [tile, setTile] = useState<VerseTile | null>(null)
  const [loading, setLoading] = useState(false)

  const load = useCallback(async (ref: string) => {
    setLoading(true)
    try {
      const t = await getSpecific(ref)
      setTile(t)
      onChange?.(t)
    } finally {
      setLoading(false)
    }
  }, [onChange])

  useEffect(() => { load(initialRef) }, [initialRef, load])

  return (
    <article className="tile" style={{ background: 'var(--card-5)' }}>
      <div className="legend">
        <span className="badge">Pinned</span>
        <input className="input" value={input} onChange={e => setInput(e.target.value)} placeholder="e.g., John 3:16" />
        <button className="btn secondary" onClick={() => load(input)} disabled={loading}>{loading ? 'Loading…' : 'Search'}</button>
      </div>
      <div style={{ marginTop: 12 }}>
        <div>{tile ? tile.text : '—'}</div>
        <div className="tile ref">{tile ? tile.ref : ''}</div>
      </div>
    </article>
  )
}
