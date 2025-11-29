import './DiamondSection.css';

const DiamondSection = () => {
    return (
        <div className="diamond-container">
            <div className="diamond-shape">
                <img
                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                    alt="Safe Hands"
                    className="diamond-image"
                />
                <div className="diamond-overlay">
                    <p className="diamond-text">
                        "Children Should be<br />In Safe Hands"
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DiamondSection;
