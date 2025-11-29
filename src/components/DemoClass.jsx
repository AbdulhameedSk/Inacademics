import React from 'react';
import './DemoClass.css';

const DemoClass = () => {
    return (
        <section className="demo-class-section">
            <div className="container">
                <div className="demo-header">
                    <h4 className="demo-subtitle">WAIT BUT WHY ?</h4>
                    <h2 className="demo-title">Submit your Details</h2>
                </div>

                <form className="demo-form">
                    <div className="form-row">
                        <input type="text" placeholder="Enter First Name" className="form-input" />
                        <input type="text" placeholder="Last Name" className="form-input" />
                        <input type="email" placeholder="Email ID" className="form-input" />
                        <div className="mobile-input-group">
                            <select className="country-code">
                                <option>+91</option>
                                <option>+1</option>
                                <option>+44</option>
                            </select>
                            <input type="tel" placeholder="Mobile No." className="form-input" />
                        </div>
                        <select className="form-select">
                            <option value="">- Select Your Curriculum -</option>
                            <option value="ib">IB</option>
                            <option value="igcse">IGCSE</option>
                            <option value="icse">ICSE</option>
                            <option value="cbse">CBSE</option>
                        </select>
                    </div>
                    <button type="submit" className="submit-btn">Submit</button>
                </form>
            </div>

            {/* Background decorative elements */}
            <div className="circle-decoration circle-1"></div>
            <div className="circle-decoration circle-2"></div>
            <div className="striped-circle circle-3"></div>
            <div className="striped-circle circle-4"></div>
        </section>
    );
};

export default DemoClass;
