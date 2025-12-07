import React from "react";

export default function Modal({ children, onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
            <div className="relative bg-white rounded shadow-lg w-full max-w-2xl p-4 z-10">{children}</div>
        </div>
    );
}
