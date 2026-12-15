import { Link } from 'react-router-dom'
import { Card, CTA, Head, Reveal, Steps, useTitle } from '../components/ui'
import { MODELS, SERVICES, WHO } from '../data'

export default function Services() {
  useTitle('Services')
  return (
    <>
      <section className="wrap page split-section services-ledger-section">
        <div className="rail">
          <Head t="Engineering support for teams that ship" p="We extend your team or build under your brand, whichever fits." />
        </div>
        <div className="split-content">
          <div className="service-ledger">
            {SERVICES.map(([, title, description]) => (
              <article className="ledger-row" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <Reveal className="audience-links">
            {WHO.map(audience => <Link key={audience} to="/contact">{audience}</Link>)}
          </Reveal>
        </div>
      </section>

      <section className="wrap">
        <Head k="How we collaborate" t="From first call to launch" />
        <Steps />
      </section>

      <section className="wrap">
        <Head k="Engagement models" t="Pick what fits you" />
        <div className="grid">{MODELS.map(([t, d]) => <Card key={t} icon="◆" title={t} text={d} />)}</div>
      </section>

      <section className="wrap"><CTA t="Tell us what you're building." /></section>
    </>
  )
}
