import { useState } from "react";
import Modal from "./Modal";

};

    return (
        <div style={{ padding: "20px" }}>
            <h2>Modal Manager</h2>

            <button
                onClick={() =>
                    openModal("Welcome", "This is a dynamic modal!")
                }
            >
                Open Modal 1
            </button>

            <button
                onClick={() =>
                    openModal("Delete", "Are you sure you want to delete?")
                }
            >
                Open Modal 2
            </button>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title={modalData.title}
                description={modalData.description}
            />
        </div>
    );
};

export default App;