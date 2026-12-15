import { Link } from 'react-router-dom'
import { Scene } from '../components/Art'
import { CTA, Steps, useTitle } from '../components/ui'
import { PHASES, PILLARS, SERVICES } from '../data'

export default function Home() {
  useTitle('')
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <h1>We build what your technology needs next.</h1>
          <p className="lead">Tech Brahmin partners with agencies and software companies to design, build and scale their products, and is building products of its own.</p>
          <div className="row">
            <Link className="btn" to="/contact">Start a project</Link>
            <Link className="btn ghost" to="/services">Explore services</Link>
          </div>
        </div>
        <div className="hero-panel"><Scene /></div>
      </section>

      <section className="content-section wrap split-section">
        <div className="rail"><h2>An engineering-first technology company</h2><p>We work from the problem outward, choosing the technology and level of process that fit the software being built.</p></div>
        <div className="split-content values-list">{PILLARS.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="content-section wrap split-section">
        <div className="rail"><h2>Software support and solutions for B2B</h2><Link className="text-link" to="/services">Explore all services</Link></div>
        <div className="split-content service-ledger">{SERVICES.map(([, title, description]) => <article className="ledger-row" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="content-section wrap split-section">
        <div className="rail"><h2>A direct path from first call to launch</h2></div>
        <Steps />
      </section>

      <section className="content-section wrap split-section">
        <div className="rail"><h2>Services today. Products next.</h2></div>
        <div className="split-content direction-list">{PHASES.map(([, title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="wrap"><CTA t="Have something to build? Let's talk." /></section>
    </>
  )
}
