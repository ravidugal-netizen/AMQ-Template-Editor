
import React from 'react';
import { CheckIcon } from './icons/CheckIcon';

interface HeaderProps {
  isEditMode: boolean;
  onToggleEditMode: () => void;
  lastSaved: string | null;
  isGenerating: boolean;
}

export const Header: React.FC<HeaderProps> = ({ isEditMode, onToggleEditMode, lastSaved, isGenerating }) => {
  return (
    <header className="bg-gray-800 text-white p-3 flex justify-between items-center shadow-md z-20">
      <h1 className="text-lg font-bold">AMQ Template Editor</h1>
      <div className="flex items-center space-x-4">
        {isGenerating ? (
           <div className="flex items-center text-sm text-yellow-400">
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Generating...</span>
          </div>
        ) : lastSaved && (
          <div className="flex items-center text-sm text-green-400">
            <CheckIcon className="w-4 h-4 mr-1" />
            <span>Saved</span>
          </div>
        )}
        <button
          onClick={onToggleEditMode}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200 text-sm"
        >
          {isEditMode ? 'Preview Mode' : 'Edit Mode'}
        </button>
      </div>
    </header>
  );
};