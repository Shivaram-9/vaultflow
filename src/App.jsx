import { useState, useEffect } from "react";
import BankingSystem from "./pages/BankingSystem";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <BankingSystem
      theme={theme}
      toggleTheme={() =>
        setTheme(theme === "dark" ? "light" : "dark")
      }
    />
  );
}

export default App;
