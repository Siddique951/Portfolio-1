import { useRef } from "react";

export default function MagneticButton({ children }) {
    const ref = useRef(null);

    const handleMouseMove = (e) => {
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const x = (e.clientX - left - width / 2) / 5;
        const y = (e.clientY - top - height / 2) / 5;

        ref.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    const reset = () => {
        ref.current.style.transform = `translate(0px, 0px)`;
    };

    return (
        <button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={reset}
            className="px-6 py-3 bg-blue-600 rounded-md text-white font-medium 
                 transition-all duration-300 hover:shadow-blue-600/50 hover:shadow-lg"
        >
            {children}
        </button>
    );
}
