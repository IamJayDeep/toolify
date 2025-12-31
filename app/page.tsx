import { CalculatorCard } from "@/components/cards";
import { calculators } from "@/data";

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {calculators.map((calc, index) => (
        <CalculatorCard
          key={index}
          title={calc.title}
          description={calc.description}
          category={calc.category}
          href={calc.href}
          tags={calc.tags}
          icon={calc.icon}
        />
      ))}
    </div>
  );
}