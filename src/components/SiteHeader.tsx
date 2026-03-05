import logo from "@/assets/logo.png";

interface SiteHeaderProps {
  onNavigate: (section: string) => void;
  onHome: () => void;
}

const navItems = ["Residential", "Commercial", "Marine", "Defense", "FEMA", "DoD Portal", "Contact"];

const SiteHeader = ({ onNavigate, onHome }: SiteHeaderProps) => {
  return (
    <header className="flex items-center justify-between px-[8%] py-5 bg-secondary border-b border-border">
      <img
        src={logo}
        alt="3D-PB Logo"
        className="h-14 cursor-pointer"
        onClick={onHome}
      />
      <nav className="hidden md:flex gap-7">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => onNavigate(item === "DoD Portal" ? "portal" : item === "Contact" ? "contact" : item.toLowerCase())}
            className="text-nav-text font-bold hover:text-nav-hover transition-colors bg-transparent border-none cursor-pointer text-sm tracking-wide"
          >
            {item}
          </button>
        ))}
      </nav>
    </header>
  );
};

export default SiteHeader;
