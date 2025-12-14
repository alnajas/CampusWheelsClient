import { useTheme } from "../contextShareAPI/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-card border border-base shadow-md transition-all duration-300 hover:scale-110"
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <FaMoon className="text-primary text-xl transition-all duration-300" />
      ) : (
        <FaSun className="text-accent text-xl transition-all duration-300" />
      )}
    </button>
  );
}
