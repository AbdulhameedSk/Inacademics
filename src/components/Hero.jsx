import './Hero.css';
import heroStudents from '../assets/hero-students-new.jpg';
import BoardCards from './BoardCards';
import DiamondSection from './DiamondSection';

const Hero = () => {
    return (
        <section className="hero-section">
            <BoardCards />

            <div className="hero-middle-image">
                <div className="overlay-gradient"></div>
                <div className="hero-content-overlay">
                    <h2 className="hero-tagline">Individual Attention. Expert Guidance Tuition. Proven Results.</h2>
                    <h3 className="hero-subline">World-Class Tutors for <span className="gold-text">IB, IGCSE, ICSE & CBSE</span></h3>
                    <p className="hero-description">Math, Physics, Chemistry & Commerce — Mastered with Ease</p>
                </div>
                <img src={heroStudents} alt="Students" className="hero-students-img" />
            </div>

            <div className="hero-bottom">
                <DiamondSection />
                <div className="hero-text-right">
                    <h2>Let your child be with the</h2>
                    <h1>"Best Tutors"</h1>
                </div>
            </div>
        </section>
    );
};

export default Hero;
