import React from 'react';
type LogoProps = {
  className?: string;
  variant?: 'dark' | 'light';
};
// Wordmark logo for Olafem Concept. "Olafem" leads with an outlined O mark,
// "Concept" as an accent script-style subline.
export function Logo({ className = '', variant = 'dark' }: LogoProps) {
  const mainColor = variant === 'light' ? 'text-white' : 'text-brand-700';
  const subColor = variant === 'light' ? 'text-accent-400' : 'text-accent-500';
  return (
    <span
      className={`inline-flex flex-col leading-none ${className}`}
      aria-label="Olafem Concept">
      
      <span className="flex items-center gap-1.5">
        <span
          className={`grid h-6 w-6 place-items-center rounded-md border-[3px] ${variant === 'light' ? 'border-white' : 'border-brand-600'}`}
          aria-hidden="true" />
        
        <span
          className={`font-display text-2xl font-extrabold tracking-tight ${mainColor}`}>
          
          lafem
        </span>
      </span>
      <span
        className={`pl-8 -mt-1 font-display text-sm font-semibold italic ${subColor}`}>
        
        Concept
      </span>
    </span>);

}