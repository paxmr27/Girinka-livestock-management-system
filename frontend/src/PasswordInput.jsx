import { useState } from 'react'

function PasswordInput({ value, onChange, placeholder, required }) {
  const [visible, setVisible] = useState(false)

  return (
    <div style={{ position: 'relative' }}>
      <input
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={{ paddingRight: '42px' }}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        style={{
          position: 'absolute',
          right: '4px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'transparent',
          border: 'none',
          padding: '4px 8px',
          fontSize: '1rem',
          cursor: 'pointer',
          lineHeight: 1,
        }}
      >
        {visible ? '🙈' : '👁️'}
      </button>
    </div>
  )
}

export default PasswordInput