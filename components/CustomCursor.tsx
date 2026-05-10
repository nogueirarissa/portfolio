"use client";
import { motion } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";

export default function CustomCursor() {
    const { x, y } = useMousePosition();

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 bg-black rounded-full pointer-events-none z-[9999] mix-blend-difference"
                animate={{ x: x - 4, y: y - 4 }}
                transition={{ type: "spring", damping: 30, stiffness: 400, mass: 0.1 }}
            />

            <motion.div
                className="fixed top-0 left-0 w-8 h-8 border-2 border-[#ff0080] rounded-full pointer-events-none z-[9998]"
                animate={{
                    x: x - 16,
                    y: y - 16,
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    x: { type: "spring", damping: 20, stiffness: 250, mass: 0.5 },
                    y: { type: "spring", damping: 20, stiffness: 250, mass: 0.5 },
                    scale: { repeat: Infinity, duration: 2 }
                }}
            />
        </>
    );
}