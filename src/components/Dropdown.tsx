import { useState } from "react";
import "../style.css";

const data = {
    India: {
        Telangana: ["Hyderabad", "Warangal"],
        Karnataka: ["Bangalore", "Mysore"],
    },
    USA: {
        California: ["Los Angeles", "San Francisco"],
        Texas: ["Houston", "Dallas"],
    },
};

const DependentDropdown = () => {
    const [country, setCountry] = useState("");
    const [state, setState] = useState("");
    const [city, setCity] = useState("");


    const handleCountry = (e) => {
        setCountry(e.target.value);
        setState(""); 
        setCity("");  
    };

    const handleState = (e) => {
        setState(e.target.value);
        setCity(""); 
    };

    return (
        <div className="dd-container">
            <div className="dd-card">
                <h2>Dependent Dropdowns</h2>

           
                <select value={country} onChange={handleCountry}>
                    <option value="">Select Country</option>
                    {Object.keys(data).map((c) => (
                        <option key={c}>{c}</option>
                    ))}
                </select>

            
                <select
                    value={state}
                    onChange={handleState}
                    disabled={!country}
                >
                    <option value="">Select State</option>
                    {country &&
                        Object.keys(data[country]).map((s) => (
                            <option key={s}>{s}</option>
                        ))}
                </select>

          
                <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    disabled={!state}
                >
                    <option value="">Select City</option>
                    {state &&
                        data[country][state].map((ct) => (
                            <option key={ct}>{ct}</option>
                        ))}
                </select>
            </div>
        </div>
    );
};

export default DependentDropdown;