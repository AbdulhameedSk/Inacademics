import './Empowerment.css';
import empowermentImg from '../assets/empowerment-classroom.png';

const Empowerment = () => {
    return (
        <section className="empowerment-section">
            <div className="container empowerment-container">
                <div className="empowerment-content">
                    <h2 className="empowerment-title">Empowering Student Success Since 2009</h2>
                    <div className="empowerment-text">
                        <p>
                            Welcome to INACADEMICS, where success meets guidance! We are passionate about empowering students to achieve their academic dreams and build a brighter future. Our experienced educators, personalized approach, and proven methods make us the trusted choice for learners of classes 7-8-9-10-11-12.
                        </p>
                        <p>
                            We have Individual experienced teacher for each subject who have designed customized courses and work sheets for IB / IGCSE / ICSE & CBSE, for Math, Physics and Chemistry and commerce tuitions in Kokapet.
                        </p>
                    </div>
                </div>
                <div className="empowerment-image-wrapper">
                    <div className="empowerment-image-oval">
                        <img
                            src={empowermentImg}
                            alt="Classroom Session"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Empowerment;
