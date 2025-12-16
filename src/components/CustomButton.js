import React from 'react';

function CustomButton({ 
  children, 
  variant = 'primary', 
  size = 'medium',
  type = 'button', 
  onClick, 
  disabled = false 
}) {
  return (
    <button 
      className={`custom-btn ${variant} ${size}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default CustomButton;