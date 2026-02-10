function Button({ label, onClick }) {
    return (
        <button onClick={onClick} className="btn-main">
            {label}
        </button>
    );
}

export default Button;