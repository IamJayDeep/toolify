import { MenuItem } from "./lib/types";

  // Menu items for your utility tool project
export const menuItems: MenuItem[] = [
    {
      name: 'Calculators',
      href: '/calculators',
      description: 'Mathematical and financial calculators'
    },
    {
      name: 'Developers Tools',
      href: '/developers',
      description: 'Code utilities and development tools'
    },
    {
      name: 'Converters',
      href: '/converters',
      description: 'Unit and format converters'
    },
    {
      name: 'Productivity',
      href: '/productivity',
      description: 'Time savers and organizers'
    },
    {
      name: 'Utilities',
      href: '/utilities',
      description: 'General purpose tools'
    }
];
  

export const calculators = [
    {
      title: "Loan Calculator",
      description: "Calculate monthly payments, interest, and total cost of your loan",
      category: "Finance",
      href: "/calculators/loan",
      tags: ["finance", "mortgage", "emi"],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      )
    },
    {
      title: "BMI Calculator",
      description: "Calculate your Body Mass Index and health category",
      category: "Health",
      href: "/calculators/bmi",
      tags: ["health", "fitness", "medical"],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    }
  ];