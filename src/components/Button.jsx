import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-3 rounded-lg font-medium transition-shadow";

    const variants = {
        primary: "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg",
        secondary: "bg-white text-gray-700 shadow hover:shadow-lg border border-gray-200",
        outline: "border-2 border-gray-200 bg-white hover:border-gray-300",
    };

    return (
        <button
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
