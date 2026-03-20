import { useState } from "react";
import "../style.css";

const DynamicList = () => {
    const [item, setItem] = useState("");
    const [list, setList] = useState([]);

    // Add item
    const handleAdd = () => {
        if (item.trim() === "") return;

        setList([...list, item]);
        setItem("");
    };

    // Delete item
    const handleDelete = (index) => {
        setList(list.filter((_, i) => i !== index));
    };

    return (
        <>
            <p className="text-center">Question:4</p>
            <div className="dl-container">
                <div className="dl-card">
                    <h4>To Do List</h4>


                    <div className="dl-input-group">
                        <input
                            type="text"
                            value={item}
                            onChange={(e) => setItem(e.target.value)}
                            placeholder="Enter item"
                        />

                        <button onClick={handleAdd}>Add</button>
                    </div>

                    <ul className="dl-list">
                        {list.map((val, index) => (
                            <li key={index} className="dl-item">
                                <span>{val}</span>
                                <button onClick={() => handleDelete(index)}>
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
};

export default DynamicList;