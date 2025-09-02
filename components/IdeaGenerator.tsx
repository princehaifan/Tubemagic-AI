
import React, { useState, useCallback } from 'react';
import { generateIdeas } from '../services/geminiService';
import { Idea } from '../types';
import Loader from './common/Loader';
import Card from './common/Card';

const IdeaGenerator: React.FC = () => {
  const [niche, setNiche] = useState('');
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateIdeas = useCallback(async () => {
    if (!niche) {
      setError('Please enter a niche or keyword.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setIdeas([]);
    try {
      const generatedIdeas = await generateIdeas(niche);
      setIdeas(generatedIdeas);
    } catch (err) {
      setError('Failed to generate ideas. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [niche]);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2 text-brand-text">Video Idea Generator</h2>
      <p className="text-brand-subtle mb-8">Never run out of content ideas again. Get viral ideas for your niche.</p>

      <div className="bg-brand-surface p-6 rounded-lg shadow-xl space-y-4">
        <div>
          <label htmlFor="niche" className="block text-sm font-medium text-brand-subtle mb-2">Your Niche or Keyword</label>
          <input
            type="text"
            id="niche"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g., 'sustainable living', 'retro gaming'"
            className="w-full bg-brand-bg border border-brand-muted rounded-md px-3 py-2 text-brand-text focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
          />
        </div>
        <button
          onClick={handleGenerateIdeas}
          disabled={isLoading}
          className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-500 transition-colors duration-300 disabled:bg-brand-muted disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? <Loader /> : '💡 Get Ideas'}
        </button>
        {error && <p className="text-red-400 text-center">{error}</p>}
      </div>

      {ideas.length > 0 && (
        <div className="mt-8">
          <h3 className="text-2xl font-bold mb-4 text-brand-text">Your Next Viral Videos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea, index) => (
              <Card key={index}>
                <div className="flex justify-between items-start">
                  <h4 className="text-lg font-semibold text-brand-text mb-2 flex-1">{idea.title}</h4>
                  <div className="flex flex-col items-center ml-4">
                    <span className="text-xs text-brand-secondary">Magic Score</span>
                    <span className="text-2xl font-bold text-brand-primary">{idea.magicScore}</span>
                  </div>
                </div>
                <p className="text-brand-subtle text-sm">{idea.description}</p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IdeaGenerator;
