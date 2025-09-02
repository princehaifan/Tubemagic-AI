
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ScriptWriter from './components/ScriptWriter';
import IdeaGenerator from './components/IdeaGenerator';
import Optimizer from './components/Optimizer';
import { Tool } from './types';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<Tool>('script-writer');

  const renderContent = () => {
    switch (activeTool) {
      case 'script-writer':
        return <ScriptWriter />;
      case 'idea-generator':
        return <IdeaGenerator />;
      case 'optimizer':
        return <Optimizer />;
      default:
        return <ScriptWriter />;
    }
  };

  return (
    <div className="flex h-screen bg-brand-bg font-sans">
      <Sidebar activeTool={activeTool} setActiveTool={setActiveTool} />
      <main className="flex-1 overflow-y-auto p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
