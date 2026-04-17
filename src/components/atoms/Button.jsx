import React from 'react';

const Button = ({ children, loading, variant = 'primary', style, ...props }) => {
  const baseStyle = {
    padding: '0.75rem 1.5rem',
    borderRadius: '0.5rem',
    fontWeight: '600',
    fontSize: '1rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'all 0.2s ease',
    opacity: loading ? 0.7 : 1,
    pointerEvents: loading ? 'none' : 'auto',
    width: '100%',
    ...style
  };

  const variants = {
    primary: {
      backgroundColor: 'var(--primary)',
      color: 'white',
      boxShadow: '0 4px 6px -1px rgba(99, 102, 241, 0.2)',
    },
    secondary: {
      backgroundColor: 'var(--surface-hover)',
      color: 'var(--text-main)',
    },
    danger: {
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      color: 'var(--danger)',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: 'var(--text-muted)',
    }
  };

  return (
    <button 
      style={{ ...baseStyle, ...variants[variant] }}
      {...props}
      onMouseOver={(e) => {
        if(!loading && variant === 'primary') e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
      }}
      onMouseOut={(e) => {
        if(!loading && variant === 'primary') e.currentTarget.style.backgroundColor = 'var(--primary)';
      }}
    >
      {loading ? 'Processing...' : children}
    </button>
  );
};

export default Button;
