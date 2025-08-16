import { Moon } from "lucide-react";
import { Toggle } from "@/src/components/ui/toggle";
import { useEffect } from "react";
import { Logo } from "./logo";
import { cn } from "../../lib/utils";

const Nav = ({ darkMode, setDarkMode, userSearch, setUserSearch }) => {
  function mode() {
    setDarkMode(!darkMode);
  }
  //state updates are asynchronous in nature

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode])

  function getUsersSeach (event) {
    setUserSearch(event.target.value);
  }


  return (
    <nav className="px-4 py-4 flex flex-col items-center gap-1.5 lg:px-8 lg:py-4 lg:flex-row lg:justify-between">
      <div className="flex items-center justify-center lg:items-center lg:gap-1">
        <Logo />
        <h1 className="font-[chillax] text-2xl">User Directory</h1>
      </div>

      <div className="flex flex-col gap-1.5 items-center lg:flex-row lg:items-center lg:gap-3">
        <input
          type="text"
          placeholder="Search..."
          value={userSearch}
          onChange={getUsersSeach}
          className={cn(
            "text-sm px-1.5 py-0.5 bg-neutral-50 rounded-sm w-80",
            darkMode && "bg-[#1C172E]"
          )}
        ></input>

        <Toggle
          pressed={darkMode}
          onPressedChange={mode}
          className={cn(
            "w-10 h-10",
            darkMode && "data-[state=on]:bg-[#1C172E]"
          )}
        >
          <Moon className={cn(darkMode && "text-white")} />
        </Toggle>
      </div>
    </nav>
  );
};

export { Nav };
