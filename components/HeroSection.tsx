
import React from 'react';
import type { TemplateColors } from '../types';

interface HeroSectionProps {
  data: {
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  colors: TemplateColors;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ data, colors }) => {
  return (
    <section className="text-center py-20 px-4 sm:py-24 md:py-32">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold font-serif" style={{ color: colors.accent }}>
          {data.title}
        </h2>
        <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto" style={{ color: colors.text }}>
          {data.subtitle}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button 
            className="px-8 py-3 font-semibold rounded-md text-white transition-all duration-300" 
            style={{ backgroundColor: colors.accent, color: colors.primary }}
          >
            {data.primaryCta}
          </button>
          <button 
            className="px-8 py-3 font-semibold rounded-md transition-colors duration-300"
            style={{ color: colors.text, borderColor: colors.text, border: '1px solid' }}
          >
            {data.secondaryCta}
          </button>
        </div>
      </div>
    </section>
  );
};
