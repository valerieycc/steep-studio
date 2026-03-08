import type { Tea } from '../types/tea'

interface TeaDetailProps {
  tea: Tea
}

export function TeaDetail({ tea }: TeaDetailProps) {
  const { origin, brewing, caffeine, theanine, demo } = tea

  return (
    <article className="tea-detail" aria-labelledby={`tea-name-${tea.id}`}>
      <h2 id={`tea-name-${tea.id}`} className="tea-detail-name">
        {tea.name}
      </h2>

      <section className="tea-detail-section">
        <h3>Origin</h3>
        <p>
          {origin.country}
          {origin.region ? ` · ${origin.region}` : ''}
        </p>
      </section>

      <section className="tea-detail-section">
        <h3>Brewing</h3>
        <dl className="brewing-dl">
          <dt>Temperature</dt>
          <dd>{brewing.temperature}</dd>
          <dt>Time</dt>
          <dd>{brewing.time}</dd>
          <dt>Ratio</dt>
          <dd>{brewing.ratio}</dd>
        </dl>
        {brewing.steps.length > 0 && (
          <>
            <h4>Steps</h4>
            <ol className="brewing-steps">
              {brewing.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </>
        )}
      </section>

      <section className="tea-detail-section tea-detail-meta">
        <h3>Caffeine & L-theanine</h3>
        <p>
          <strong>Caffeine:</strong> {caffeine} · <strong>L-theanine:</strong> {theanine}
        </p>
      </section>

      <section className="tea-detail-section">
        <h3>About this tea</h3>
        <p className="tea-detail-demo">{demo}</p>
      </section>
    </article>
  )
}
