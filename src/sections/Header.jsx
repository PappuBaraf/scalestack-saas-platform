import { Link as LinkScroll } from "react-scroll";
import { useEffect, useState } from "react";
import clsx from "clsx";

const navItems = [
  "home",
  "features",
  "solutions",
  "pricing",
  "customers",
  "integrations",
  "blog",
  "contact",
];

const Header = ({ themeMode, setThemeMode }) => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const themeOptions = [
    { key: "light", label: "Light" },
    { key: "dark", label: "Dark" },
    { key: "night", label: "Night" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 32);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const NavLink = ({ title }) => (
    <LinkScroll
      onClick={() => setIsOpen(false)}
      to={title}
      offset={-100}
      spy
      smooth
      activeClass="nav-active"
      className="base-bold text-slate-700 transition-colors duration-500 cursor-pointer hover:text-primary dark:text-slate-200 dark:hover:text-accent max-lg:my-3 max-lg:text-lg"
    >
      {title === "home" ? "Home" : title.charAt(0).toUpperCase() + title.slice(1)}
    </LinkScroll>
  );

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 z-50 w-full py-10 transition-all duration-500 max-lg:py-4",
        hasScrolled && "py-2 bg-white/80 shadow-sm backdrop-blur-[8px] dark:bg-slate-950/80",
      )}
    >
      <div className="container flex h-14 items-center max-lg:px-5">
        <LinkScroll
          to="hero"
          spy
          smooth
          className="z-2 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white lg:hidden"
        >
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-white">S</span>
          <span>ScaleStack</span>
        </LinkScroll>

        <div
          className={clsx(
            "w-full max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:w-full max-lg:bg-white max-lg:opacity-0 dark:max-lg:bg-slate-950",
            isOpen ? "max-lg:opacity-100" : "max-lg:pointer-events-none",
          )}
        >
          <div className="max-lg:relative max-lg:flex max-lg:flex-col max-lg:min-h-screen max-lg:p-6 max-lg:overflow-hidden sidebar-before max-md:px-4">
            <nav className="max-lg:relative max-lg:z-2 max-lg:my-auto">
              <ul className="flex items-center gap-6 max-lg:block max-lg:px-12">
                {navItems.slice(0, 4).map((item) => (
                  <li key={item} className="nav-li">
                    <NavLink title={item} />
                  </li>
                ))}

                <li className="nav-logo">
                  <LinkScroll
                    to="hero"
                    offset={-250}
                    spy
                    smooth
                    className="max-lg:hidden transition-transform duration-500 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-2 text-lg font-bold text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white">
                      <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-white">S</span>
                      ScaleStack
                    </span>
                  </LinkScroll>
                </li>

                {navItems.slice(4).map((item) => (
                  <li key={item} className="nav-li">
                    <NavLink title={item} />
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden items-center gap-1 rounded-full border border-slate-300 bg-white/90 p-1 dark:border-slate-700 dark:bg-slate-900/90 lg:flex">
            {themeOptions.map((option) => (
              <button
                key={option.key}
                type="button"
                aria-label={`Switch to ${option.label} mode`}
                onClick={() => setThemeMode(option.key)}
                className={clsx(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-300",
                  themeMode === option.key
                    ? "bg-primary text-white"
                    : "text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          <LinkScroll to="contact" offset={-100} spy smooth>
            <button
              type="button"
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20"
            >
              Get Started
            </button>
          </LinkScroll>
          <button
            className="lg:hidden z-2 size-10 border-2 border-slate-300 rounded-full flex justify-center items-center dark:border-slate-700"
            onClick={() => setIsOpen((prevState) => !prevState)}
            aria-label="Toggle navigation"
          >
            <img
              src={`/images/${isOpen ? "close" : "magic"}.svg`}
              alt="menu"
              className="size-1/2 object-contain"
            />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;