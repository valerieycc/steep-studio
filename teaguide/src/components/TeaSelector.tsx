import { useState } from 'react'
import type { Tea } from '../types/tea'

interface TeaSelectorProps {
  teas: Tea[]
  selectedTea: Tea | null
  onSelectTea: (tea: Tea | null) => void
}

export function TeaSelector({ teas, selectedTea, onSelectTea }: TeaSelectorProps) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)

  const filtered =
    query.trim() === ''
      ? teas
      : teas.filter(
          (t) =>
            t.name.toLowerCase().includes(query.toLowerCase()) ||
            t.origin.region?.toLowerCase().includes(query.toLowerCase()) ||
            t.origin.country.toLowerCase().includes(query.toLowerCase())
        )

  const handleSelect = (tea: Tea) => {
    onSelectTea(tea)
    setQuery(tea.name)
    setFocused(false)
  }

  const handleClear = () => {
    setQuery('')
    onSelectTea(null)
    setFocused(true)
  }

  return (
    <div className="tea-selector">
      <label htmlFor="tea-search">Search or select a tea</label>
      <div className="search-row">
        <input
          id="tea-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="e.g. Longjing, Matcha, Darjeeling"
          aria-expanded={focused && filtered.length > 0}
          aria-controls="tea-list"
        />
        {selectedTea && (
          <button type="button" className="clear-btn" onClick={handleClear} aria-label="Clear selection">
            Clear
          </button>
        )}
      </div>
      {focused && (
        <ul id="tea-list" className="tea-list" role="listbox">
          {filtered.length === 0 ? (
            <li className="tea-list-empty">No tea found. Try another name or pick from the list.</li>
          ) : (
            filtered.map((tea) => (
              <li
                key={tea.id}
                role="option"
                tabIndex={0}
                className={selectedTea?.id === tea.id ? 'selected' : ''}
                onMouseDown={(e) => {
                  e.preventDefault()
                  handleSelect(tea)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleSelect(tea)
                  }
                }}
              >
                {tea.name}
                <span className="tea-list-origin">
                  {tea.origin.country}
                  {tea.origin.region ? ` · ${tea.origin.region}` : ''}
                </span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}
