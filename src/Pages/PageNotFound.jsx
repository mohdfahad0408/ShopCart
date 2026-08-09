import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const PageNotFound = () => {
  const overlayRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      const gradient = `radial-gradient(circle 120px at ${x}px ${y}px, transparent 0%, black 150px)`;

      overlayRef.current.style.maskImage = gradient;
      overlayRef.current.style.webkitMaskImage = gradient;
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gray-900 text-white">
      {/* Main Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
        <h1 className="mb-4 text-6xl font-extrabold tracking-wide">
          404
        </h1>

        <h2 className="mb-4 text-3xl font-bold">
          Page Not Found
        </h2>

        <p className="max-w-md text-lg text-gray-300">
          Sorry, we couldn't find the page you're looking for.
        </p>

        <Link
          to="/"
          className="mt-8 rounded-lg bg-orange-600 px-6 py-3 font-semibold transition hover:bg-orange-500"
        >
          Go Home
        </Link>
      </div>

      {/* Spotlight Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-20 bg-black pointer-events-none"
        style={{
          maskImage:
            "radial-gradient(circle 120px at 50% 50%, transparent 0%, black 150px)",
          WebkitMaskImage:
            "radial-gradient(circle 120px at 50% 50%, transparent 0%, black 150px)",
        }}
      />
    </div>
  );
};

export default PageNotFound;