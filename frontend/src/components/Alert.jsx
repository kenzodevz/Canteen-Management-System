const Alert = ({ message, type = 'error', onClose }) => {
  if (!message) return null

  return (
    <div className={`alert alert-${type}`}>
      {message}
      {onClose && (
        <button 
          onClick={onClose} 
          style={{ 
            float: 'right', 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Alert
