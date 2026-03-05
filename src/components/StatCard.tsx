interface StatCardProps {
  value: string;
  label: string;
}

const StatCard = ({ value, label }: StatCardProps) => {
  return (
    <div className="flex-1 min-w-[200px] bg-stat-bg p-6 rounded-lg border border-stat-border text-center">
      <h3 className="text-primary text-3xl font-bold m-0">{value}</h3>
      <p className="text-secondary-foreground mt-1 text-sm">{label}</p>
    </div>
  );
};

export default StatCard;
