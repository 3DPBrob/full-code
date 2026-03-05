import StatCard from "./StatCard";

interface Stat {
  value: string;
  label: string;
}

interface DivisionSectionProps {
  title: string;
  description: string;
  image: string;
  stats?: Stat[];
}

const DivisionSection = ({ title, description, image, stats }: DivisionSectionProps) => {
  return (
    <section className="py-20 px-[10%] animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
      <p className="text-secondary-foreground max-w-[900px] leading-relaxed mt-4 text-base md:text-lg">
        {description}
      </p>
      <img
        src={image}
        alt={title}
        className="w-full mt-8 rounded-lg"
        loading="lazy"
      />
      {stats && stats.length > 0 && (
        <div className="flex gap-6 md:gap-10 mt-10 flex-wrap">
          {stats.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      )}
    </section>
  );
};

export default DivisionSection;
