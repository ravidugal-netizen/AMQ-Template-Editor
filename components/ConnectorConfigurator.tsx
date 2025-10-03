import React from 'react';
import type { Connector, ConnectorType } from '../types';

interface ConnectorConfiguratorProps {
  connector: Connector;
  onChange: (newConnector: Connector) => void;
}

const connectorTypes: ConnectorType[] = ['URL', 'AMQ_RAG', 'AMQ_EXCEL', 'MAP_URL', 'KNOWLEDGE_BASE', 'LEARNING_VIDEOS'];

const defaultConfigs: Record<ConnectorType, any> = {
    URL: { url: '#', linkText: 'Learn More'},
    AMQ_RAG: { ragAgent: '', userRole: '', tags: ''},
    AMQ_EXCEL: { serverUrl: '', auth: 'None'},
    MAP_URL: { googleMapUrl: ''},
    KNOWLEDGE_BASE: { folders: [] },
    LEARNING_VIDEOS: { folders: [] },
};

export const ConnectorConfigurator: React.FC<ConnectorConfiguratorProps> = ({ connector, onChange }) => {
    
    const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newType = e.target.value as ConnectorType;
        onChange({
            type: newType,
            config: defaultConfigs[newType],
        } as Connector);
    };

    const handleConfigChange = (field: string, value: any) => {
        // FIX: Add type assertion to handle updating a discriminated union property.
        // TypeScript cannot infer the correct type for the config object after spreading `connector.config`.
        onChange({
            ...connector,
            config: {
                ...connector.config,
                [field]: value,
            },
        } as Connector);
    };
    
    const handleFoldersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const folders = e.target.value.split(',').map(f => f.trim()).filter(f => f);
        handleConfigChange('folders', folders);
    }

    return (
        <div className="space-y-3 pt-3 border-t">
            <div>
                <label className="block text-xs font-medium text-gray-600">Connector Type</label>
                <select value={connector.type} onChange={handleTypeChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                    {connectorTypes.map(type => (
                        <option key={type} value={type}>{type.replace('_', ' ')}</option>
                    ))}
                </select>
            </div>
            
            {connector.type === 'URL' && 'url' in connector.config && (
                <>
                    <div>
                        <label className="block text-xs font-medium text-gray-600">URL</label>
                        <input type="text" value={connector.config.url} onChange={(e) => handleConfigChange('url', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm"/>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-600">Link Text</label>
                        <input type="text" value={connector.config.linkText} onChange={(e) => handleConfigChange('linkText', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm"/>
                    </div>
                </>
            )}

            {connector.type === 'AMQ_RAG' && 'ragAgent' in connector.config && (
                 <>
                    <div>
                        <label className="block text-xs font-medium text-gray-600">RAG Agent</label>
                        <input type="text" value={connector.config.ragAgent} onChange={(e) => handleConfigChange('ragAgent', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm"/>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-600">User Role</label>
                        <input type="text" value={connector.config.userRole} onChange={(e) => handleConfigChange('userRole', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm"/>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-600">Tags (comma-separated)</label>
                        <input type="text" value={connector.config.tags} onChange={(e) => handleConfigChange('tags', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm"/>
                    </div>
                </>
            )}
            
            {connector.type === 'AMQ_EXCEL' && 'serverUrl' in connector.config && (
                 <>
                    <div>
                        <label className="block text-xs font-medium text-gray-600">MCP Server URL</label>
                        <input type="text" value={connector.config.serverUrl} onChange={(e) => handleConfigChange('serverUrl', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm"/>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-600">Authorization</label>
                        <select value={connector.config.auth} onChange={(e) => handleConfigChange('auth', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm">
                            <option>None</option>
                            <option>OAUTH</option>
                            <option>Token</option>
                        </select>
                    </div>
                </>
            )}

            {connector.type === 'MAP_URL' && 'googleMapUrl' in connector.config && (
                 <div>
                    <label className="block text-xs font-medium text-gray-600">Google Map URL</label>
                    <input type="text" value={connector.config.googleMapUrl} onChange={(e) => handleConfigChange('googleMapUrl', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm"/>
                </div>
            )}
            
            {(connector.type === 'KNOWLEDGE_BASE' || connector.type === 'LEARNING_VIDEOS') && 'folders' in connector.config && (
                 <div>
                    <label className="block text-xs font-medium text-gray-600">Folder Names (comma-separated)</label>
                    <input type="text" value={connector.config.folders.join(', ')} onChange={handleFoldersChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm"/>
                </div>
            )}
        </div>
    );
};