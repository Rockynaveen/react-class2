import { useState } from "react";
import "../style.css";
const ShowMore = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const text =
        "React is a powerful JavaScript library for building user interfaces. It allows developers to create reusable components, manage state efficiently, and build fast and scalable web applications with ease.";

    const limit = 100;
    return (
        <>
            <p className="text-center">Question:5</p>
            <div className="sm-container">
                <div className="sm-card">
                    <h2>Show More / Show Less</h2>

                    <p className="sm-text">
                        {isExpanded ? text : text.slice(0, limit) + "..."}
                    </p>

                    <button
                        className="sm-btn"
                        onClick={() => setIsExpanded(prev => !prev)}
                    >
                        {isExpanded ? "Show Less" : "Show More"}
                    </button>
                </div>
            </div>
        </>
    );
};

export default ShowMore;