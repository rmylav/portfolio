import { useState } from "react"
import { experience } from "../data/experience"
import "../styles/Experience.css"

function Experience() {
    const [selected, setSelected] = useState(0)
    const current = experience[selected]

    return (
        <div className="experience_full" id="experience">
            <h2 className="experience_header">Experience</h2>
            <div className="experience_content">
                <ul className="exp_sidebar">
                    {experience.map((exp, index) => (
                        <li
                            key={index}
                            className={`exp_tab ${selected === index ? "active" : ""}`}
                            onClick={() => setSelected(index)}
                        >
                            {exp.company}
                        </li>
                    ))}
                </ul>
                <div className="exp_detail">
                    <h3 className="exp_role">{current.role} @ <span>{current.company}</span></h3>
                    <p className="exp_time">{current.time}</p>
                    <ul className="exp_list">
                        {current.desc.map((point, i) => (
                            <li key={i}>{point}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Experience