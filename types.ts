
export type ConnectorType = 'URL' | 'AMQ_RAG' | 'AMQ_EXCEL' | 'MAP_URL' | 'KNOWLEDGE_BASE' | 'LEARNING_VIDEOS';

export type Connector = 
  | { type: 'URL'; config: { url: string; linkText: string; } }
  | { type: 'AMQ_RAG'; config: { ragAgent: string; userRole: string; tags: string; } }
  | { type: 'AMQ_EXCEL'; config: { serverUrl: string; auth: 'None' | 'OAUTH' | 'Token'; } }
  | { type: 'MAP_URL'; config: { googleMapUrl: string; } }
  | { type: 'KNOWLEDGE_BASE'; config: { folders: string[]; } }
  | { type: 'LEARNING_VIDEOS'; config: { folders: string[]; } };

export interface FeatureCardData {
  id: number;
  icon: 'Location' | 'Heartbeat' | 'Database' | 'Building' | 'UserGroup' | 'Sparkles' | 'BookOpen' | 'VideoCamera';
  title: string;
  description: string;
  connector: Connector;
}

export interface TemplateColors {
  primary: string;
  background: string;
  text: string;
  accent: string;
  cardBackground: string;
  cardText: string;
}

export interface TemplateData {
  brandName: string;
  hero: {
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  features: FeatureCardData[];
  colors: TemplateColors;
}
