import logo from '../assets/techbrahmin-icon-v5.svg'
import darkLogo from '../assets/techbrahmin-icon-dark.svg'

export function Logo({ footer = false }) {
  return (
    <span className={`logo${footer ? ' logo--footer' : ''}`}>
      <img src={logo} alt="" className="logo-img logo-img--light" />
      <img src={darkLogo} alt="" className="logo-img logo-img--dark" />
      <span className="logo-word"><span>Tech</span><strong>Brahmin</strong></span>
    </span>
  )
}
