
import React from 'react';
import { FeatureCard } from './FeatureCard';
import type { FeatureCardData, TemplateColors } from '../types';

interface FeaturesSectionProps {
  features: FeatureCardData[];
  colors: TemplateColors;
  isEditMode: boolean;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ features, colors, isEditMode }) => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} colors={colors} isEditMode={isEditMode} />
          ))}
        </div>
      </div>
    </section>
  );
};
