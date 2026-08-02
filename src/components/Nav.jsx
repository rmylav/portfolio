import "../styles/Nav.css"
function Nav () {
    return (
         <nav>
            <div className="nav_title"></div>
            <ul className="nav_list">
                <li className="nav_list_about"><a href= "#hero">Rekha</a></li>
                <li className="nav_list_about"><a href= "#about">About Me</a></li>
                <li className="nav_list_skills"><a href="#skills">Skills</a></li>
                <li className="nav_list_experience"><a href="#experience">Experience</a></li>
                <li className="nav_list_testimonials"><a href = "#testimonials">Recommendations</a></li>
            </ul>            
        </nav>
    )
}

export default Nav