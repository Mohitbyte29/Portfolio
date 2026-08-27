import Link from 'react-router-dom'

const navLinks = [
    { to: '/about', label: 'About' },
    { to: '/skills', label: 'Skills' },
    { to: '/testimonials', label: 'Testimonials' },
    { to: '/contact', label: 'Contact' }
]

const Navbar = () => {
  return (
    <header>
        <nav>
            <a>
                PM<span>.</span>
            </a>

            {navLinks.map((link) => (
                <Link key={link.to} to={link.to}>
                    {link.label}
                </Link>
            ))}
        </nav>
    </header>
  )
}

export default Navbar