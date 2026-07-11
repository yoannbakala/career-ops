import { motion } from "framer-motion";

export function AnimatedButton({ children, onClick, variant = "primary", className = "" }) {
  const styles = {
    primary: {
      background: "#6366f1",
      color: "#fff",
      border: "none",
    },
    secondary: {
      background: "transparent",
      color: "#6366f1",
      border: "2px solid #6366f1",
    },
  };

  return (
    <motion.button
      className={className}
      onClick={onClick}
      whileHover={{ scale: 1.05, boxShadow: "0 4px 20px rgba(99,102,241,0.3)" }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      style={{
        padding: "0.75rem 1.5rem",
        borderRadius: "8px",
        fontSize: "1rem",
        fontWeight: 600,
        cursor: "pointer",
        ...styles[variant],
      }}
    >
      {children}
    </motion.button>
  );
}
