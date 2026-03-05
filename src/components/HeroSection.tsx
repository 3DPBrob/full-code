import heroBg from "@/assets/hero-bg.jpg";

interface HeroSectionProps {
  onExplore: () => void;
}

const HeroSection = ({ onExplore }: HeroSectionProps) => {
  return (
    <section
      className="h-[90vh] flex flex-col items-center justify-center text-center relative bg-cover bg-center"
      style={{ backgroundImage: `linear-gradient(rgba(5,7,12,0.7), rgba(5,7,12,0.85)), url(${heroBg})` }}
    >
      <h1 className="text-4xl md:text-6xl font-bold tracking-widest animate-fade-in">
        THE FUTURE OF CONSTRUCTION
      </h1>
      <p className="max-w-[700px] text-secondary-foreground mt-5 text-lg md:text-xl px-4 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
        3D-PB deploys advanced robotic concrete printing systems capable of building housing, infrastructure, marine habitats and hardened defense structures faster, stronger and more efficiently than traditional construction.
      </p>
      <button
        onClick={onExplore}
        className="mt-10 bg-primary text-primary-foreground px-8 py-4 rounded-md font-bold text-sm tracking-wide hover:shadow-[0_0_30px_hsl(195_100%_65%/0.5)] transition-all opacity-0 animate-fade-in"
        style={{ animationDelay: "0.4s" }}
      >
        Explore Technology
      </button>
    </section>
  );
};

export default HeroSection;
