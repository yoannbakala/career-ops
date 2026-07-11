import { motion } from "framer-motion";

export function AnimatedCard({ children, className = "" }) {
  return (
    <motion.div
      className={`animated-card ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
      whileTap={{ scale: 0.97 }}
      style={{
        padding: "1.5rem",
        borderRadius: "12px",
        background: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        cursor: "pointer",
      }}
    >
      {children}
    </motion.div>
  );
}
