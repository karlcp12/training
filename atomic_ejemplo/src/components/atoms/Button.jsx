export function Button({ children }) {
    return (
        <button style={{
            padding: "8px 16px",
            background: "#1a1c20",
            color: "white",
            border: "none",
            borderRadius: "6px",
        }}
        >
            {children}
        </button>
    )
}

export default Button