import { useEffect, useRef } from "react";
import "../style.css";

const Modal = ({ isOpen, onClose, title, description }) => {
    const modalRef = useRef();

    // Close on outside click
    const handleOutsideClick = (e) => {
        if (modalRef.current && !modalRef.current.contains(e.target)) {
            onClose();
        }
    };

    // Add event listener
    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleOutsideClick);
        }
        return () =>
            document.removeEventListener("mousedown", handleOutsideClick);
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content" ref={modalRef}>
                <h2>{title}</h2>
                <p>{description}</p>

                <button className="close-btn" onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    );
};

export default Modal;