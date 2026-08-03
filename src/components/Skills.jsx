import { skills } from "../data/skills"
import "../styles/Skills.css"

function Skills(){
    return (
        <div className="skills_main section_container" id="skills">
            <div className="skills_label">
                    <h2 className="skills_header">skills</h2>
                    <div className="skills_vline"></div>
            </div>
            <div className="skills_grid">
                        {skills.map((skill, index) => (
                        <div className="skill_category" key={index}>
                            <h3 className="skill_cat_name">{skill.category}</h3>
                            <div className="skill_tags">
                                {skill.items.map((item, i) => (
                                    <span className="skill_tag" key={i}>{item}</span>
                                ))}
                            </div>
                        </div>
                    ))}                    
            </div>   
        </div>            
    )
}

export default Skills