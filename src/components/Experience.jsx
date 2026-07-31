import { experience } from "../data/experience"
import "../styles/Experience.css"

function Experience(){
    return(
        <div className="experience_full">
            <h2 className="experience_title">Experience</h2>
            {experience.map(item => (
              <div className="experience_list">
                <div className="experience_header"> 
                    <h3 className="experience_company">{item.company}</h3> 
                    <span className="exp_separator">·</span>
                    <p className="experience_role">{item.role}</p> 
                    <span className="exp_separator">·</span>
                    <p className="experience_time">{item.time}</p>
                </div>    
                <p className="experience_desc">
                    <ul>
                        {item.desc.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </p>    
              </div>
            ))}
        </div>
    )
}

export default Experience