import './Courses.css';
import igcseImage from '../assets/igcse-image.png';
import ibImage from '../assets/ib-image.png';
import icseImage from '../assets/icse-image.png';
import cbseImage from '../assets/cbse-image.png';

const coursesData = [
    {
        id: 1,
        title: "IB Tuition",
        subtitle: "International Baccalaureate",
        image: ibImage,
        desc: "Get One On One IB Tuition Classes With Certified IB Tutors. Join Inacademics for Pre-Planned & Complete Guide for Online IB Middle Years Programme And Diploma Programme Tuition."
    },
    {
        id: 2,
        title: "IGCSE Tuition",
        subtitle: "Cambridge/Edexcel",
        image: igcseImage,
        desc: "Our individualized, focused online Tuition sessions help prepare students of IGCSE to get the highest grade during examinations. Get useful strategies and shortcuts."
    },
    {
        id: 3,
        title: "ICSE Tuition",
        subtitle: "Indian Certificate of Secondary Education",
        image: icseImage,
        desc: "Comprehensive curriculum coverage for ICSE students with a focus on conceptual clarity, literature, and scientific application. Expert guidance for board exams."
    },
    {
        id: 4,
        title: "CBSE Tuition",
        subtitle: "Central Board of Secondary Education",
        image: cbseImage,
        desc: "Expert guidance for CBSE board exams, ensuring strong fundamentals in Math, Science, and other core subjects. NCERT-focused approach for maximum scoring."
    }
];

const Courses = () => {
    return (
        <section id="courses" className="section courses">
            <div className="container">
                <div className="section-header">
                    <h4 className="section-label">Programs</h4>
                    <h2 className="section-title-serif">OUR ACADEMY PROGRAMS</h2>
                </div>

                <div className="courses-grid">
                    {coursesData.map((course) => (
                        <div className="program-card" key={course.id}>
                            <div className="program-image">
                                <img src={course.image} alt={course.title} />
                            </div>
                            <div className="program-content">
                                <h3 className="program-title">{course.title}</h3>
                                <h4 className="program-subtitle">{course.subtitle}</h4>
                                <p className="program-desc">{course.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Courses;
