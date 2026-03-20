import { useState } from "react";
import "../style.css";

const StepperForm = () => {
    const [step, setStep] = useState(1);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
    });

    // Handle input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Navigation
    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    return (
        <>
             <p className="text-center py-3 my-5">Question:6</p>
            <div className="sf-container">
                <div className="sf-card">
                    <h2>Multi-Step Form</h2>

                    {/* Step Indicator */}
                    <p className="sf-step">Step {step} of 3</p>

                    {/* Step 1 */}
                    {step === 1 && (
                        <div>
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                            />
                            <button onClick={nextStep} disabled={!formData.name}>
                                Next
                            </button>
                        </div>
                    )}

                    {/* Step 2 */}
                    {step === 2 && (
                        <div>
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                            />

                            <div className="sf-buttons">
                                <button onClick={prevStep}>Back</button>
                                <button onClick={nextStep} disabled={!formData.email}>
                                    Next
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 3 (Review) */}
                    {step === 3 && (
                        <div>
                            <h3>Review Details</h3>
                            <p><strong>Name:</strong> {formData.name}</p>
                            <p><strong>Email:</strong> {formData.email}</p>

                            <div className="sf-buttons">
                                <button onClick={prevStep}>Back</button>
                                <button onClick={() => alert("Form Submitted!")}>
                                    Submit
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default StepperForm;