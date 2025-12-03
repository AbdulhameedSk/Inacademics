import { CheckCircle } from 'lucide-react';
import aboutImage from '../assets/about-classroom.png';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about">
            <div className="container about-container">

                {/* IMAGE SIDE */}
                <div className="about-image">
                    <div className="about-diamond-wrapper">
                        <div className="about-diamond-shape">
                            <img
                                src={aboutImage}
                                alt="About Inacademics"
                                className="about-img"
                            />
                        </div>
                    </div>

                    <div className="about-badge">
                        <span className="badge-number">10+</span>
                        <span className="badge-text">Years of Excellence</span>
                    </div>
                </div>

                {/* TEXT SIDE */}
                <div className="about-content">
                    <h2 className="section-title">
                        Why Choose Inacademics?
                    </h2>

                    <p className="about-desc">
                        We are dedicated to providing the best online learning experience.
                        Our platform is built on the belief that education should be accessible,
                        affordable, and high-quality.
                    </p>

                    <ul className="about-list">
                        <li><CheckCircle size={20} color="#106EBE" /> Expert-led courses</li>
                        <li><CheckCircle size={20} color="#106EBE" /> Interactive learning materials</li>
                        <li><CheckCircle size={20} color="#106EBE" /> 24/7 student support</li>
                        <li><CheckCircle size={20} color="#106EBE" /> Career guidance and mentorship</li>
                    </ul>

                    <a href="#contact" className="btn btn-primary">
                        Learn More About Us
                    </a>
                </div>

            </div>
        </section>
    );
};

export default About;
