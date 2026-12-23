import { profile } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {year} {profile.name}. Built with React + Vite.</p>
        <p className="footer-sub">{profile.location}</p>
      </div>
    </footer>
  )
}
