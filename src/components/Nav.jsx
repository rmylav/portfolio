import "../styles/Nav.css"
import { useState, useEffect } from "react"
import { MdEmail } from "react-icons/md"
import { FaLinkedin } from "react-icons/fa"
import { FaGithub } from "react-icons/fa"

function Nav() {
    const [active, setActive] = useState("")
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    useEffect(() => {
        const sections = document.querySelectorAll("section[id], div[id]")
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) setActive(entry.target.id)
                })
            },
            { threshold: 0.5 }
        )
        sections.forEach(s => observer.observe(s))
        return () => observer.disconnect()
    }, [])

    return (
        <nav className={scrolled ? "scrolled" : ""}>            
            <a href="#hero" className="nav_logo">R</a>
            <ul className="nav_list">
                {["about", "skills", "experience", "recommendations"].map(section => (
                    <li key={section} className="nav_item">
                        <a 
                            href={`#${section}`}
                            className={active === section ? "active" : ""}
                            onClick={() => setActive(section)}
                        >
                            {section}
                        </a>
                    </li>
                ))}
            </ul>
            <div className="nav_icons">
                <a href="mailto:your@email.com" className="nav_icon">
                    <MdEmail />
                </a>
                <a href="https://linkedin.com/in/rekhamylav" target="_blank" className="nav_icon">
                    <FaLinkedin />
                </a>
                <a href="https://github.com/rmylav" target="_blank" className="nav_icon">
                    <FaGithub />
                </a>
            </div>
        </nav>
    )
}

export default Nav