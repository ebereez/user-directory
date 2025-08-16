import { useState } from "react";
import { Nav } from "./components/ui/nav";
import { Cards } from "./components/ui/cards";
import { cn } from "./lib/utils";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  const [userSearch, setUserSearch] = useState("");

  return (
    <div
      className={cn(
        "w-screen min-h-screen flex flex-col bg-[#E5E9FA]",
        darkMode && "bg-[#231E36] text-white"
      )}
    >
      <Nav
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        userSearch={userSearch}
        setUserSearch={setUserSearch}
      />
      <Cards darkMode={darkMode} userSearch={userSearch} />
    </div>
  );
}

export default App;
