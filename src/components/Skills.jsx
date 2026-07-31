import { skills } from "../data/skills"
import "../styles/Skills.css"

function Skills(){
    return (
        <div className="skills_main">
            <h2 className="skills_title">Skills</h2>
                <div className="skills_grid">
                    {skills.map(skill => (
                    <div>                      
                        <h3 className="skills_category_heading">{skill.category}</h3>
                            <ul className="skills_list">
                                {skill.items.map(item => (
                                    <li className="skills_list_item">{item}</li>
                                ))}
                            </ul>               
                    </div>
                    ))}                    
                </div>   
        </div>            
    )
}

export default Skills