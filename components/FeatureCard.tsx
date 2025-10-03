
import React from 'react';
import type { FeatureCardData, TemplateColors } from '../types';
import { LocationIcon } from './icons/LocationIcon';
import { HeartbeatIcon } from './icons/HeartbeatIcon';
import { DatabaseIcon } from './icons/DatabaseIcon';
import { BuildingIcon } from './icons/BuildingIcon';
import { UserGroupIcon } from './icons/UserGroupIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { VideoCameraIcon } from './icons/VideoCameraIcon';

interface FeatureCardProps {
  feature: FeatureCardData;
  colors: TemplateColors;
  isEditMode: boolean;
}

const iconMap: Record<FeatureCardData['icon'], React.FC<React.SVGProps<SVGSVGElement>>> = {
  Location: LocationIcon,
  Heartbeat: HeartbeatIcon,
  Database: DatabaseIcon,
  Building: BuildingIcon,
  UserGroup: UserGroupIcon,
  Sparkles: SparklesIcon,
  BookOpen: BookOpenIcon,
  VideoCamera: VideoCameraIcon,
};

export const FeatureCard: React.FC<FeatureCardProps> = ({ feature, colors, isEditMode }) => {
  const IconComponent = iconMap[feature.icon];

  return (
    <div 
      className="p-8 rounded-lg shadow-lg flex flex-col text-center items-center transition-all duration-300 relative"
      style={{ backgroundColor: colors.cardBackground }}
    >
      {isEditMode && (
        <>
            <div className="absolute top-2 right-2 px-2 py-1 bg-gray-600 rounded-full text-white flex items-center justify-center text-xs font-bold opacity-70">{feature.connector.type}</div>
        </>
      )}
      <div 
        className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)'}}
      >
        <IconComponent className="w-8 h-8" style={{ color: colors.accent }}/>
      </div>
      <h3 className="text-xl font-bold mb-2 font-serif" style={{ color: colors.text }}>{feature.title}</h3>
      <p className="text-base mb-6 flex-grow" style={{ color: colors.cardText }}>{feature.description}</p>
      {feature.connector.type === 'URL' && (
        <a 
          href={feature.connector.config.url} 
          className="mt-auto font-semibold" 
          style={{ color: colors.accent }}
        >
          {feature.connector.config.linkText}
        </a>
      )}
    </div>
  );
};
