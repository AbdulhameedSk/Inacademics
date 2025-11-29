import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import { Quote, Star, MapPin } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import './Testimonials.css';

const getRandomColor = (name) => {
    const colors = ['#EF5350', '#AB47BC', '#5C6BC0', '#26A69A', '#FFA726', '#8D6E63'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
};

const testimonialsData = [
    {
        id: 1,
        name: "Aarav Patel",
        role: "IB Student",
        text: "The IB tuition at Inacademics has been a game-changer for me. The tutors are incredibly knowledgeable and supportive. I've seen a significant improvement in my grades.",
        stars: 5,
        source: "Google Reviews"
    },
    {
        id: 2,
        name: "Zara Khan",
        role: "IGCSE Student",
        text: "I was struggling with Physics, but the personalized attention I received here helped me understand complex concepts easily. Highly recommended!",
        stars: 5,
        source: "Google Reviews"
    },
    {
        id: 3,
        name: "Rohan Gupta",
        role: "CBSE Student",
        text: "The study materials and test series are top-notch. They really prepare you well for the board exams. The teachers are always available to clear doubts.",
        stars: 4,
        source: "Google Reviews"
    },
    {
        id: 4,
        name: "Ishita Sharma",
        role: "ICSE Student",
        text: "Inacademics provides a great learning environment. The interactive sessions and practical examples make learning fun and effective.",
        stars: 5,
        source: "Google Reviews"
    },
    {
        id: 5,
        name: "Vihaan Singh",
        role: "Parent",
        text: "I am very happy with my son's progress. The regular updates and feedback from the tutors help us track his performance. Great institute!",
        stars: 5,
        source: "Google Reviews"
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials">
            <div className="container">
                <div className="section-header">
                    <span className="subtitle">What Students Say</span>
                    <h2 className="section-title">Testimonials</h2>
                </div>

                <Swiper
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={'auto'}
                    coverflowEffect={{
                        rotate: 50,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    modules={[EffectCoverflow, Pagination, Autoplay]}
                    className="testimonials-swiper"
                >
                    {testimonialsData.map((item) => (
                        <SwiperSlide key={item.id} className="testimonial-slide">
                            <div className="slide-content">
                                <Quote className="quote-icon" size={32} color="#00bcd4" />
                                <p className="review-text">"{item.text}"</p>
                                <div className="review-divider"></div>
                                <div className="review-author">
                                    <div
                                        className="review-avatar-placeholder"
                                        style={{ backgroundColor: getRandomColor(item.name) }}
                                    >
                                        {item.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="review-name">{item.name}</h4>
                                        <span className="review-role">{item.role}</span>
                                    </div>
                                </div>
                                <div className="review-stars">
                                    {[...Array(item.stars)].map((_, i) => (
                                        <Star key={i} size={16} fill="#FFD700" color="#FFD700" />
                                    ))}
                                </div>
                                <div className="source-badge">
                                    <MapPin size={12} />
                                    <span>{item.source}</span>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="google-link-container">
                    <a href="https://www.google.com/maps/place/INACADEMICS/@17.3875088,78.3383915,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb952ab56768f3:0x510d94b3c5952b5e!8m2!3d17.3875037!4d78.3409718!16s%2Fg%2F11mcrt3lv_?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="view-all-btn">
                        View All Reviews on Google
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
