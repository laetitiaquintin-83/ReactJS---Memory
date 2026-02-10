function Button({ label, onClick }) {
    return (
        <button onClick={onClick} style={{
            backgroundColor: '#ff0000',
            color: 'white',
            border: '2px solid white',
            padding: '12px 30px',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            borderRadius: '8px',
            cursor: 'pointer',
            margin: '10px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
            transition: 'all 0.3s ease'
        }}
            onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#cc0000';
                e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#ff0000';
                e.target.style.transform = 'scale(1)';
            }}
        >
            {label}
        </button>
    );
}

export default Button;