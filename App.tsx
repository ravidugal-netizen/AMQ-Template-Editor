
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import type { TemplateData } from './types';
import { DEFAULT_TEMPLATE_DATA } from './constants';

const App: React.FC = () => {
  const [isEditMode, setIsEditMode] = useState<boolean>(true);
  const [templateData, setTemplateData] = useState<TemplateData>(DEFAULT_TEMPLATE_DATA);
  const [templateName, setTemplateName] = useState<string>('AMQ Template');
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const toggleEditMode = useCallback(() => {
    setIsEditMode(prev => !prev);
  }, []);

  const handleSave = useCallback(() => {
    setLastSaved(new Date().toLocaleTimeString());
  }, []);

  const handleReset = useCallback(() => {
    setTemplateData(DEFAULT_TEMPLATE_DATA);
    setTemplateName('AMQ Template');
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-100 font-sans">
      <Header 
        isEditMode={isEditMode} 
        onToggleEditMode={toggleEditMode} 
        lastSaved={lastSaved} 
        isGenerating={isGenerating}
      />
      <div className="flex flex-1 overflow-hidden">
        {isEditMode && (
          <Sidebar
            templateData={templateData}
            setTemplateData={setTemplateData}
            templateName={templateName}
            setTemplateName={setTemplateName}
            onSave={handleSave}
            onReset={handleReset}
            lastSaved={lastSaved}
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
          />
        )}
        <main className="flex-1 overflow-y-auto transition-colors duration-300" style={{ backgroundColor: isEditMode ? '#1f2937' : templateData.colors.background }}>
          <div className="w-full">
            <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
              <h1 className="text-2xl font-bold font-serif" style={{ color: templateData.colors.accent }}>
                {templateData.brandName}
              </h1>
              <div className="hidden md:flex items-center space-x-4">
                 <span className="text-sm" style={{ color: templateData.colors.text }}>View as:</span>
                 <button className="bg-gray-700/50 text-white text-sm px-4 py-1.5 rounded-md">Internal User</button>
              </div>
            </nav>
            <HeroSection data={templateData.hero} colors={templateData.colors} />
            <FeaturesSection features={templateData.features} colors={templateData.colors} isEditMode={isEditMode} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;