import { useState } from 'react'
import type { Tea } from './types/tea'
import teasData from './data/teas.json'
import { TeaSelector } from './components/TeaSelector'
import { TeaDetail } from './components/TeaDetail'
import './App.css'

const teas: Tea[] = teasData as Tea[]

function App() {
  const [selectedTea, setSelectedTea] = useState<Tea | null>(null)

  return (
    <div className="app">
      <header className="app-header">
        <h1>Misty Tea Clay - Tea Guide</h1>
        <p className="app-subtitle">Origin, brewing, and a little bit of science</p>
      </header>

      <section className="hero-image-wrap" aria-label="Tea serving scene">
        <img
          className="hero-image"
          src="/DSC02132.jpg"
          alt="A tea tasting setup with cups and leaves laid out on a wooden table"
          loading="eager"
        />
      </section>

      <main className="app-main">
        <TeaSelector
          teas={teas}
          selectedTea={selectedTea}
          onSelectTea={setSelectedTea}
        />
        {selectedTea ? (
          <TeaDetail tea={selectedTea} />
        ) : (
          <p className="app-placeholder">Select or search for a tea above to see its origin, brewing technique, and more.</p>
        )}
      </main>
    </div>
  )
}

export default App
