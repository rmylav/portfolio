import {testimonials} from "../data/testimonials.js"
import "../styles/Testimonials.css"

function Testimonials() {
    return(
        <div className="testimonials_main section_container" id="recommendations">
            <div className="test_label">
                <h2 className="test_header"> recommendations </h2>
                <div className="test_vline"></div>
            </div> 
            
            <div className="test-grid">
            {testimonials.map((testimonial, index) => ( 
                    <div className="test-card" key={index}>
                        <div className="test-mark">"</div>
                        <p className="test-quote">{testimonial.desc}</p>
                        <div className="test-role">{testimonial.role} · {testimonial.company}</div>
                    </div>        

            ))}
            </div>
        </div>
    )

}

export default Testimonials