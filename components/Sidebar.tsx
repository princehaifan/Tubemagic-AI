
import React from 'react';
import { Tool } from '../types';
import { ICONS } from '../constants';

interface SidebarProps {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
}

const tools: { id: Tool; name: string }[] = [
  { id: 'script-writer', name: 'AI Script Writer' },
  { id: 'idea-generator', name: 'Idea Generator' },
  { id: 'optimizer', name: 'Content Optimizer' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeTool, setActiveTool }) => {
  return (
    <aside className="w-64 bg-brand-surface p-4 flex flex-col">
      <div className="flex items-center space-x-3 mb-10">
        {ICONS['logo']}
        <h1 className="text-xl font-bold text-brand-text">TubeMagic</h1>
      </div>
      <nav className="flex flex-col space-y-2">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setActiveTool(tool.id)}
            className={`flex items-center space-x-3 p-3 rounded-lg text-left transition-colors duration-200 ${
              activeTool === tool.id
                ? 'bg-brand-primary text-white shadow-lg'
                : 'text-brand-subtle hover:bg-brand-muted/50 hover:text-brand-text'
            }`}
          >
            {ICONS[tool.id]}
            <span className="font-medium">{tool.name}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
