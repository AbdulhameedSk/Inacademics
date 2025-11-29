import { CheckCircle, ArrowRight } from 'lucide-react';
import empowermentImg from '../assets/tutoring-new.png';
import './Features.css';

const Features = () => {
    const benefits = [
        "Individualized Attention",
        "Personalized Environment",
        "Convenient",
        "Value-driven Classes",
        "Result-oriented",
        "Cost Effective"
    ];

    return (
        <section className="section features">
            <div className="container">
                <div className="features-container">
                    {/* Left Image */}
                    <div className="features-image-wrapper">
                        <div className="diamond-shape">
                            <img src={empowermentImg} alt="Top Quality Tutoring" className="features-img" />
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="features-content">
                        <h2 className="section-title">Let your child be with the</h2>
                        <h2 className="features-title">"Best Tutors"</h2>
                        <p className="features-desc">
                            Inacademics' tutoring program is precisely fabricated to impart the best
                            quality teaching to students following the IB Guidelines. We efficiently
                            harness the suitable teaching methods and tools to boost the confidence and
                            problem-solving skills of the students.
                        </p>

                        <div className="features-list">
                            {benefits.map((benefit, index) => (
                                <div className="feature-item" key={index}>
                                    <CheckCircle className="check-icon" size={20} />
                                    <span>{benefit}</span>
                                </div>
                            ))}
                        </div>

                        <div className="discover-box">
                            <h3 className="discover-title">Discover</h3>
                            <div className="discover-buttons">
                                <a href="#ib" className="btn-discover">
                                    IB Tuitions <ArrowRight size={16} />
                                </a>
                                <a href="#igcse" className="btn-discover">
                                    IGCSE Tuitions <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
