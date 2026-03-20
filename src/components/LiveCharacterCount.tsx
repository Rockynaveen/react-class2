import { useState } from "react";
import "../style.css"

function CharacterCounter() {
    const [text, setText] = useState("");

    const maxLimit = 100;
    const warningLimit = 80;

    const remaining = maxLimit - text.length;
    const isWarning = text.length >= warningLimit;
    const isMax = text.length === maxLimit;

    return (
        <>
         <p className="text-center mt-4">Question 2:</p>
        <div className="container">
           
            <div className="card">
                <h2 className="title">Live Character Counter</h2>

                <textarea
                    value={text}
                    maxLength={maxLimit}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Start typing your message..."
                    className="textarea"
                />
                <div className="footer">
                    <span
                        className={`count ${isMax ? "red-text" : isWarning ? "orange-text" : ""}`}
                    >
                    {text.length}/{maxLimit}
                    </span>

                    <span className="remaining">
                        {remaining} characters left
                    </span>
                </div>

                {isWarning && !isMax && (
                    <p className="message orange-text">
                        ⚠️ You are nearing the limit
                    </p>
                )}

                {isMax && (
                    <p className="message red-text">
                        ❌ Character limit reached
                    </p>
                )}
            </div>
        </div>
        </>
    );
}

export default CharacterCounter;