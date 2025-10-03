
import React, { useState } from 'react';
import type { TemplateData, FeatureCardData, Connector } from '../types';
import { SaveIcon } from './icons/SaveIcon';
import { AIAssistant } from './AIAssistant';
import { ConnectorConfigurator } from './ConnectorConfigurator';

interface SidebarProps {
  templateData: TemplateData;
  setTemplateData: React.Dispatch<React.SetStateAction<TemplateData>>;
  templateName: string;
  setTemplateName: React.Dispatch<React.SetStateAction<string>>;
  onSave: () => void;
  onReset: () => void;
  lastSaved: string | null;
  isGenerating: boolean;
  setIsGenerating: React.Dispatch<React.SetStateAction<boolean>>;
}

type ActiveTab = 'Templates' | 'Content' | 'Colors' | 'AI Assistant';

export const Sidebar: React.FC<SidebarProps> = ({
  templateData,
  setTemplateData,
  templateName,
  setTemplateName,
  onSave,
  onReset,
  lastSaved,
  isGenerating,
  setIsGenerating,
}) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('Templates');

  const handleDataChange = <T extends keyof TemplateData,>(field: T, value: TemplateData[T]) => {
    setTemplateData(prev => ({ ...prev, [field]: value }));
  };

  const handleHeroChange = (field: keyof TemplateData['hero'], value: string) => {
    setTemplateData(prev => ({
      ...prev,
      hero: { ...prev.hero, [field]: value },
    }));
  };
  
  const handleFeatureChange = (index: number, field: 'title' | 'description', value: string) => {
    const newFeatures = [...templateData.features];
    newFeatures[index][field] = value;
    handleDataChange('features', newFeatures);
  }

  const handleConnectorChange = (index: number, newConnector: Connector) => {
    const newFeatures = [...templateData.features];
    newFeatures[index].connector = newConnector;
    handleDataChange('features', newFeatures);
  };

  const handleColorChange = (field: keyof TemplateData['colors'], value: string) => {
    setTemplateData(prev => ({
      ...prev,
      colors: { ...prev.colors, [field]: value },
    }));
  }

  const exportTemplate = () => {
    const dataStr = JSON.stringify({ templateName, templateData }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = 'template.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const loadTemplate = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const result = JSON.parse(e.target?.result as string);
          if (result.templateName && result.templateData) {
            setTemplateName(result.templateName);
            setTemplateData(result.templateData);
          }
        } catch (error) {
          console.error("Error parsing template file", error);
          alert("Invalid template file.");
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <aside className="w-96 bg-white shadow-lg flex flex-col z-10">
      <div className="border-b">
        <nav className="flex">
          {['Templates', 'Content', 'Colors', 'AI Assistant'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as ActiveTab)}
              className={`flex-1 p-3 text-sm font-semibold transition-colors duration-200 ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex-1 p-4 overflow-y-auto space-y-6">
        {activeTab === 'Templates' && (
          <div>
            <h2 className="text-lg font-bold mb-4 text-gray-800">Template Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Template Name</label>
                <input type="text" value={templateName} onChange={(e) => setTemplateName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Brand Name</label>
                <input type="text" value={templateData.brandName} onChange={(e) => handleDataChange('brandName', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"/>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'Content' && (
          <div>
            <h2 className="text-lg font-bold mb-4 text-gray-800">Content Settings</h2>
             <div className="space-y-4">
                 <h3 className="text-md font-semibold text-gray-700 border-b pb-2">Hero Section</h3>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <input type="text" value={templateData.hero.title} onChange={(e) => handleHeroChange('title', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"/>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">Subtitle</label>
                    <textarea value={templateData.hero.subtitle} onChange={(e) => handleHeroChange('subtitle', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 h-24"/>
                 </div>
                 <h3 className="text-md font-semibold text-gray-700 border-b pb-2 mt-6">Service Cards</h3>
                 {templateData.features.map((feature, index) => (
                    <div key={feature.id} className="p-3 border rounded-md space-y-3 bg-gray-50">
                        <label className="block text-sm font-bold text-gray-800">Card {index + 1}</label>
                        <input type="text" value={feature.title} onChange={(e) => handleFeatureChange(index, 'title', e.target.value)} placeholder="Title" className="block w-full border border-gray-300 rounded-md shadow-sm p-2"/>
                        <textarea value={feature.description} onChange={(e) => handleFeatureChange(index, 'description', e.target.value)} placeholder="Description" className="block w-full border border-gray-300 rounded-md shadow-sm p-2 h-20"/>
                        <ConnectorConfigurator 
                          connector={feature.connector}
                          onChange={(newConnector) => handleConnectorChange(index, newConnector)}
                        />
                    </div>
                 ))}
             </div>
          </div>
        )}
        {activeTab === 'Colors' && (
            <div>
                <h2 className="text-lg font-bold mb-4 text-gray-800">Color Palette</h2>
                <div className="grid grid-cols-2 gap-4">
                    {Object.keys(templateData.colors).map(key => (
                        <div key={key}>
                            <label className="capitalize block text-sm font-medium text-gray-700">{key.replace(/([A-Z])/g, ' $1')}</label>
                            <input type="color" value={(templateData.colors as any)[key]} onChange={(e) => handleColorChange(key as keyof TemplateData['colors'], e.target.value)} className="mt-1 h-10 w-full border border-gray-300 rounded-md cursor-pointer"/>
                        </div>
                    ))}
                </div>
            </div>
        )}
        {activeTab === 'AI Assistant' && (
          <AIAssistant
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
            templateData={templateData}
            setTemplateData={setTemplateData}
          />
        )}
      </div>
      <div className="p-4 border-t space-y-3 bg-gray-50">
        <div className="bg-blue-50 border border-blue-200 text-blue-800 text-sm rounded-md p-3">
            <p className="font-semibold">Save & Version Control</p>
            <button onClick={onSave} className="mt-2 w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded flex items-center justify-center">
              <SaveIcon className="w-4 h-4 mr-2" />
              Save Current Version
            </button>
            <p className="text-xs text-center mt-2">Last saved: {lastSaved || 'Not saved yet'}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
           <label className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded text-center cursor-pointer">
              Load Template
              <input type="file" accept=".json" onChange={loadTemplate} className="hidden"/>
            </label>
            <button onClick={exportTemplate} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded">
              Export Template
            </button>
        </div>
        <button onClick={onReset} className="w-full bg-red-100 hover:bg-red-200 text-red-700 font-semibold py-2 px-4 rounded">Reset to Default</button>
      </div>
    </aside>
  );
};
