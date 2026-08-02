import {testimonials} from "../data/testimonials.js"
import "../styles/Testimonials.css"

function Testimonials() {
    return(
        <div className="testimonials_main" id="testimonials">
            <h2 className="testimonials_header"> Testimonials </h2>
            <div className="testimonials_content">
            {testimonials.map((testimonial, index) => ( 
                <div className="testimonial_card" key={index}>
                    <div className="testimonial_inner">
                        <div className="testimonial_front">
                            <p>...{testimonial.highlight}...</p>
                        </div>
                        <div className="testimonial_back">
                            <p>{testimonial.desc}</p>
                            <div className="testimonial_footer"> 
                                <span className="testimonial_role">{testimonial.role}</span>
                                <span className="testimonial_company">{testimonial.company}</span>
                            </div>   
                        </div>    
                    </div>        
                </div>
            ))}
            </div>
        </div>
    )

}

export default Testimonials