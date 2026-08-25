import { useCallback, useEffect, useRef } from "react";
import { useSfx } from "utils/use-sfx";
import SoundBar from "./SoundBar/SoundBar";
import { MENULINKS } from "../../constants";

const Header = ({ children }) => {
  const inputRef = useRef(null);
  const sfx = useSfx();

  const handleClick = useCallback(
    (e) => {
      sfx.play(e.target.checked ? "pop" : "pop-down");
    },
    [sfx],
  );

  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape" && inputRef.current?.checked) {
      inputRef.current.checked = false;
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <nav className="w-full fixed top-0 py-4 z-50 select-none bg-black/80 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <div className="flex items-center justify-between section-container">
        <a href="#home" className="flex items-center gap-2 group link">
          <span className="text-xl font-bold font-mono text-white tracking-wider group-hover:text-indigo-light transition-colors">
            <span className="text-indigo-light">&lt;</span>Balamurali<span className="text-indigo-light">/&gt;</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {MENULINKS.map((link) => (
            <a
              key={link.name}
              href={`#${link.ref}`}
              className="text-sm font-mono text-gray-light-3 hover:text-white transition-colors link"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="outer-menu relative flex items-center gap-6 z-[1]">
          <SoundBar />
          <input
            ref={inputRef}
            aria-labelledby="menu"
            aria-label="menu"
            className="checkbox-toggle link absolute top-0 right-0 w-6 h-6 opacity-0 md:hidden"
            type="checkbox"
            onClick={handleClick}
          />
          <div className="hamburger md:hidden w-6 h-6 flex items-center justify-center">
            <div className="relative flex-none w-full bg-white duration-300 flex items-center justify-center" />
          </div>
          {children}
        </div>
      </div>
    </nav>
  );
};

export default Header;
