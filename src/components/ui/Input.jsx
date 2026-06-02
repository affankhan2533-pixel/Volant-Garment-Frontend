import { forwardRef } from 'react';
import { cn } from '../../lib/utils.js';

/**
 * Luxury Input — bottom-border style, text always visible in both themes
 */
const Input = forwardRef(function Input(
  { label, error, className, type = 'text', ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          style={{
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--fg-muted)',
            fontFamily: 'var(--font-body)',
          }}
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        className={cn(className)}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          borderBottom: error ? '1px solid #DC2626' : '1px solid var(--border-dark)',
          padding: '0.65rem 0',
          fontSize: '0.9rem',
          /* Explicit color so it's always visible regardless of theme */
          color: 'var(--fg)',
          outline: 'none',
          fontFamily: 'var(--font-body)',
          transition: 'border-color 0.25s ease',
          caretColor: '#C8A96B',
        }}
        onFocus={(e) => { e.target.style.borderBottomColor = '#C8A96B'; }}
        onBlur={(e) => { e.target.style.borderBottomColor = error ? '#DC2626' : 'var(--border-dark)'; }}
        {...props}
      />
      {error && (
        <p style={{ fontSize: '11px', color: '#DC2626', marginTop: '2px', fontFamily: 'var(--font-body)' }}>
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
