export interface MenuItem {
  name: string;
  href: string;
  description?: string;
  icon?: React.ReactNode;
}


export interface CalculatorCardProps {
  title: string;
  description: string;
  category: string;
  href: string;
  icon?: React.ReactNode;
  tags?: string[];
}