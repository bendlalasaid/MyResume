import { RichText } from './RichText';
import {
  aiWorkflow,
  links,
  localAI,
  location,
  summary,
  workItems,
} from './portfolioData';

export function PortfolioPage() {
  return (
    <main className="page">
      <header>
        <h1>Said Bendlala</h1>
        <p>{location}</p>
        <p className="summary">{summary}</p>
      </header>

      <section aria-labelledby="ai">
        <h2 id="ai">AI workflow</h2>
        <ul className="links">
          {aiWorkflow.map((item) => (
            <li key={item.title}>
              <strong>{item.title}:</strong> {item.text}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="local-ai">
        <h2 id="local-ai">Local AI</h2>
        <ul className="links">
          {localAI.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="work">
        <h2 id="work">Work</h2>

        {workItems.map((item) => (
          <article className="entry" key={item.title}>
            <h3>
              {item.href ? <a href={item.href}>{item.title}</a> : item.title}{' '}
              <span className="period">{item.period}</span>
            </h3>
            {item.description && (
              <p>
                <RichText text={item.description} />
              </p>
            )}
            {item.points && (
              <ul className="links">
                {item.points.map((point) => (
                  <li key={point.label}>
                    <a href={point.href}>{point.label}</a>:{' '}
                    <RichText text={point.text} />
                  </li>
                ))}
              </ul>
            )}
            {item.note && (
              <p className="note">
                {item.note.before}
                <a href={item.note.href}>{item.note.label}</a>
                {item.note.after}
              </p>
            )}
            {item.stack && <p className="note">{item.stack}</p>}
          </article>
        ))}
      </section>

      <footer>
        <p>
          Email: <a href={links.email}>hello@bendlala.com</a>
        </p>
        <p>
          <a href={links.website}>bendlala.com</a> · <a href={links.github}>GitHub</a> ·{' '}
          <a href={links.x}>X</a>
        </p>
        <p className="pdf-line">
          <a href={links.resume}>Resume (PDF)</a>
        </p>
      </footer>
    </main>
  );
}
