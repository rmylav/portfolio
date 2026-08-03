
import { experience } from "../data/experience"
import { achievements } from "../data/achievements"
import "../styles/Experience.css"

function Experience() {

    return (
        <div className="experience_full section_container" id="experience">
            <div className="experience_label">
                <h2 className="experience_header">experience</h2>
                <div className="experience_vline"></div>
            </div> 
            <div className="experience_content" id="experience">
                <div className="exp_timeline">
                    {experience.map((exp, index) => (
                        <div className="exp_item" key={index}>
                            <div className="exp_meta">
                                <span className="exp_period">{exp.time}</span>
                                <span className="exp_company">{exp.company}</span>
                            </div>
                            <h3 className="exp_role">{exp.role}</h3>
                            <ul className="exp_list">
                                {exp.desc.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <p className="ach_eyebrow">Key Achievements</p>
                <div className="ach_grid">
                    {achievements.map((item, index) => (
                        <div className="ach_card" key={index}>
                            <p className="ach_text">
                                {item.before}
                                <span className="ach_highlight">{item.highlight}</span>
                                {item.after}
                            </p>
                        </div>
                    ))}
                </div>
            </div>       
        </div>
    )
}

export default Experience