import React from 'react'
import type { VerseTile } from '../types'

const palettes = ['var(--card-1)','var(--card-2)','var(--card-3)','var(--card-4)','var(--card-5)','var(--card-6)']

type Props = { tiles: VerseTile[], offsetStart?: number }
export default function TileWall({ tiles, offsetStart = 0 }: Props) {
  return (
    <>
      {tiles.slice(offsetStart).map((t, i) => {
        const bg = palettes[(i + 3) % palettes.length]
        return (
          <article key={t.ref + i} className="tile" style={{ background: bg }}>
            <div>{t.text}</div>
            <div className="tile ref">{t.ref}</div>
          </article>
        )
      })}
    </>
  )
}
