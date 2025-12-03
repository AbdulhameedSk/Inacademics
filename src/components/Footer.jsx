import { MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="footer-container">

                {/* LEFT SECTION */}
                <div className="footer-content">
                    <h2 className="footer-heading">CONTACT US</h2>

                    <p className="footer-subtext">
                        Visit us in person— it's the best way to connect!
                    </p>
                    <p className="footer-subtext-small">
                        Please feel free to contact us
                    </p>

                    <a
                        href="https://wa.me/919014010410"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whatsapp-btn"
                    >
                        <MessageCircle size={20} />
                        Message us on WhatsApp
                    </a>

                    <div className="company-info">
                        <h3 className="company-name">INACADEMICS</h3>

                        <p className="company-address">
                            117 - 1st Floor, Raichandani Business Bay, Above Karachi Bakery,<br />
                            Kokapet, Hyderabad - 500075
                        </p>

                        <p className="company-phone">
                            +91 9014010410 / 8143610410
                        </p>
                    </div>
                </div>

                {/* MAP SECTION */}
                <div className="footer-map">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.666639886366!2d78.3383915!3d17.3875088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb952ab56768f3%3A0x510d94b3c5952b5e!2sINACADEMICS!5e0!3m2!1sen!2sin!4v1716300000000!5m2!1sen!2sin"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="INACADEMICS Location"
                    ></iframe>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
