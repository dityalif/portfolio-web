import React from 'react';

export default function SectionPlaceholder({ id, title, className = "" }) {
  return (
    <section 
      id={id} 
      className={`min-h-screen w-full flex flex-col items-center justify-center p-12 border-t border-emerald-900/20 ${className}`}
    >
      <h2 className="text-4xl md:text-5xl font-bold text-stone-200 mb-4">{title}</h2>
      <p className="text-stone-500 text-lg">Coming Soon</p>
    </section>
  );
}
