import React, { useEffect, useState } from "react";
import { setHtmlDark, getSystemPrefersDark } from "../utils/theme";

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme"); 
    if (saved) return saved === "dark";
    return getSystemPrefersDark();
  });

  useEffect(() => {
    setHtmlDark(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <button
      aria-pressed={isDark}
      onClick={() => setIsDark((prev) => !prev)}
      className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700"
    >
      {isDark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
