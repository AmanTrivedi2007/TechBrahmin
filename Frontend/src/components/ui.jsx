/* eslint-disable react-refresh/only-export-components */
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { STEPS } from '../data'

export const useTitle = t => {
  useEffect(() => {
    document.title = t ? `${t} — Tech Brahmin` : 'Tech Brahmin — Software Engineering & Products'
  }, [t])
}

export const Reveal = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
)

export const Head = ({ t, p }) => (
  <div className="head"><h2>{t}</h2>{p && <p>{p}</p>}</div>
)

export const Card = ({ title, text }) => (
  <article className="card"><h3>{title}</h3><p>{text}</p></article>
)

export const Steps = () => (
  <div className="process-list">
    {STEPS.map(([, title, description]) => (
      <article className="process-step" key={title}>
        <h3>{title}</h3>
        <p>{description}</p>
      </article>
    ))}
  </div>
)

export const CTA = ({ t }) => (
  <div className="cta"><h2>{t}</h2><Link className="btn" to="/contact">Talk to us</Link></div>
)

export const Err = ({ s }) =>
  s === 'error' ? <p className="err" role="alert">Something went wrong. Please try again.</p>
  : s === 'limit' ? <p className="err" role="alert">Too many attempts. Please wait a minute.</p>
  : null
