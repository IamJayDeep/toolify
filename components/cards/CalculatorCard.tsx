'use client';

import Link from 'next/link';
import { CalculatorCardProps } from '@/lib/types';

const CalculatorCard = ({ 
  title, 
  description, 
  category, 
  href, 
  icon,
  tags = [] 
}: CalculatorCardProps) => {
  return (
    <Link 
      href={href}
      className="group block bg-background/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:bg-background/70 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            {icon && (
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors duration-200">
                {icon}
              </div>
            )}
            <div>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
                {title}
              </h3>
              <span className="inline-block px-2 py-1 text-xs font-medium bg-secondary/10 text-secondary rounded-full mt-1">
                {category}
              </span>
            </div>
          </div>
          
          <p className="text-foreground/80 mb-4 line-clamp-2">
            {description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag, index) => (
              <span 
                key={index}
                className="inline-block px-2 py-1 text-xs bg-muted/20 text-muted rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex-shrink-0 ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <svg 
            className="w-5 h-5 text-primary" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </div>
      </div>
    </Link>
  );
};

export default CalculatorCard;