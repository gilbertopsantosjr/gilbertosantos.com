import Logo from './Logo'

export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <a href="mailto:chat@gilbertosantos.com">chat@gilbertosantos.com</a>
        <a href="https://linkedin.com/in/gilbertopsantosjr">LinkedIn</a>
        <a href="https://github.com/gilbertopsantosjr">GitHub</a>
        <span className="soft">AI consulting, software and training. Based in Dublin.</span>
        <span className="soft">© {new Date().getFullYear()} Gilberto Santos</span>
      </div>
    </footer>
  )
}
