function Button({ children, color, isPressed, onClick }) {

  return <button className={`btn btn-${color} ${isPressed ? "active" : ""}`} onClick={onClick}> {children} </button>
}

export default Button;
