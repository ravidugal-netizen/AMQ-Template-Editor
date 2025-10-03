
import type { TemplateData } from './types';

export const DEFAULT_TEMPLATE_DATA: TemplateData = {
  brandName: 'Carenza',
  hero: {
    title: 'Welcome to a Life Enriched',
    subtitle: 'Discover senior living that goes beyond care - a life full of vitality, connection, and comfort.',
    primaryCta: 'Explore Communities',
    secondaryCta: 'Schedule a Tour',
  },
  features: [
    {
      id: 1,
      icon: 'Location',
      title: 'Find a Community',
      description: 'Locate a Carenza residence near you.',
      connector: { type: 'URL', config: { url: '#', linkText: 'Search Now' } },
    },
    {
      id: 2,
      icon: 'Heartbeat',
      title: 'Assisted Living',
      description: 'Personal care assistance with daily activities.',
      connector: { type: 'URL', config: { url: '#', linkText: 'Learn More' } },
    },
    {
      id: 3,
      icon: 'Database',
      title: 'Memory Care',
      description: 'Specialized care for Alzheimer\'s and dementia.',
      connector: { type: 'URL', config: { url: '#', linkText: 'Explore Care' } },
    },
    {
      id: 4,
      icon: 'Building',
      title: 'Healthcare Services',
      description: 'On-site medical care and wellness programs.',
      connector: { type: 'URL', config: { url: '#', linkText: 'View Services' } },
    },
    {
      id: 5,
      icon: 'UserGroup',
      title: 'Community Life',
      description: 'Engaging social, recreational, and cultural activities.',
      connector: { type: 'URL', config: { url: '#', linkText: 'See Activities' } },
    },
    {
      id: 6,
      icon: 'Sparkles',
      title: 'Amenities',
      description: 'Fine dining, wellness centers, and beautiful grounds.',
      connector: { type: 'URL', config: { url: '#', linkText: 'Discover Amenities' } },
    },
    {
      id: 7,
      icon: 'BookOpen',
      title: 'Resources',
      description: 'Helpful articles and guides for seniors and families.',
      connector: { type: 'KNOWLEDGE_BASE', config: { folders: ['Finance', 'Health'] } },
    },
    {
      id: 8,
      icon: 'VideoCamera',
      title: 'Virtual Tours',
      description: 'Explore our communities from the comfort of your home.',
      connector: { type: 'LEARNING_VIDEOS', config: { folders: ['Community Walkthroughs'] } },
    },
  ],
  colors: {
    primary: '#002244', // Dark Navy Blue
    background: '#002244', // Dark Navy Blue
    text: '#FFFFFF', // White
    accent: '#D4AF37', // Gold
    cardBackground: '#002B55',
    cardText: '#E0E0E0',
  },
};
