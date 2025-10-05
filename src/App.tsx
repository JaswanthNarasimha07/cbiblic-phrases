import React, { useCallback, useMemo, useState } from 'react'
import BurstSafeRandom from './components/BurstSafeRandom'
import TileWall from './components/TileWall'
import PinnedTile from './components/PinnedTile'
import type { VerseTile } from './types'

const CAP = 12

export default function App() {
  const [tileStack, setTileStack] = useState<VerseTile[]>([])
  const [paused, setPaused] = useState(false)

  const [pinLookup, setPinLookup] = useState<VerseTile | null>(null)

  const onNewTile = useCallback((tile: VerseTile) => {
    setTileStack(prev => [tile, ...prev].slice(0, CAP))
  }, [])

  const gridTiles = useMemo(() => tileStack, [tileStack])

  return (
    <div className="app">
      <div className="toolbar">
        <div className="title">cbiblic phrases</div>
        <div className="right-controls">
          <BurstSafeRandom cap={CAP} onNewTile={onNewTile} paused={paused} />
          <label className="toggle">
            <input type="checkbox" checked={paused} onChange={e => setPaused(e.target.checked)} />
            {paused ? 'Paused' : 'Pause queue'}
          </label>
        </div>
      </div>

      <div className="grid">
        <PinnedTile initialRef="John 3:16" onChange={setPinLookup} />
        <TileWall tiles={gridTiles} offsetStart={0} />
      </div>
    </div>
  )
}
