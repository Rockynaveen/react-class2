import { useState } from "react";
import "../style.css";

const TogglePassword = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <p className="text-center">Question:3</p>
            <div className="tp-container">

                <div className="tp-card">
                    <h2 className="tp-title">Password Field</h2>

                    <div className="tp-input-group">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            className="tp-input"
                        />

                        <button
                            className="tp-btn"
                            onClick={() => setShowPassword(prev => !prev)}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TogglePassword;