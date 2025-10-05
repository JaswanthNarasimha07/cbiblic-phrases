import React, { useCallback, useRef, useState } from 'react'
import type { VerseTile } from '../types'

const API_BASE = 'https://labs.bible.org/api/?type=json'

async function getRandom(): Promise<VerseTile> {
  const res = await fetch(`${API_BASE}&passage=random`)
  const arr = await res.json()
  const v = arr[0]
  const ref = `${v.bookname} ${v.chapter}:${v.verse}`
  return { ref, text: v.text.trim() }
}

type Props = {
  cap: number
  onNewTile: (tile: VerseTile) => void
  paused: boolean
}

export default function BurstSafeRandom({ cap, onNewTile, paused }: Props) {
  const requestQueue = useRef<symbol[]>([])
  const isPumping = useRef(false)
  const [queued, setQueued] = useState(0)

  const pump = useCallback(async () => {
    if (isPumping.current) return
    isPumping.current = true
    try {
      while (requestQueue.current.length) {
        if (paused) break
        requestQueue.current.shift()
        setQueued(requestQueue.current.length)
        try {
          const tile = await getRandom()
          onNewTile(tile)
        } catch {}
      }
    } finally {
      isPumping.current = false
    }
  }, [onNewTile, paused])

  const enqueue = useCallback(() => {
    requestQueue.current.push(Symbol('req'))
    setQueued(requestQueue.current.length)
    if (!paused) pump()
  }, [pump, paused])

  return (
    <div className="left-controls">
      <button className="btn primary" onClick={enqueue}>New Random</button>
      <span className="muted">in queue: {queued}</span>
    </div>
  )
}
