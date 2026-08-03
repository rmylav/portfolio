import '../styles/Footer.css'


function Footer() {
    return (
        <footer className="section_container">
            <div className="footer_logo">Rekha <span>Mylav</span></div>
            <ul className="footer_links">
                <li><a href="mailto:r.mylav@gmail.com">Email</a></li>
                <li><a href="https://linkedin.com/in/rekhamylav" target="_blank" rel="noreferrer">LinkedIn</a></li>
                <li><a href="https://github.com/rmylav" target="_blank" rel="noreferrer">GitHub</a></li>
            </ul>
            <p className="footer_copy">© 2026 · Seattle, WA</p>
        </footer>
    )
}

export default Footer