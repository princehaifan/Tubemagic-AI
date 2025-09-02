
import React, { useState, useCallback } from 'react';
import { generateOptimization } from '../services/geminiService';
import { OptimizationResult } from '../types';
import Loader from './common/Loader';
import Card from './common/Card';

const Optimizer: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOptimize = useCallback(async () => {
    if (!topic) {
      setError('Please describe your video topic.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const optimizationResult = await generateOptimization(topic);
      setResult(optimizationResult);
    } catch (err) {
      setError('Failed to generate optimizations. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [topic]);
  
  const CopyableField: React.FC<{ title: string; content: string }> = ({ title, content }) => {
    const handleCopy = () => navigator.clipboard.writeText(content);
    return (
        <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
                <h4 className="text-lg font-semibold text-brand-text">{title}</h4>
                <button onClick={handleCopy} className="bg-brand-muted text-brand-text px-3 py-1 rounded-md text-sm hover:bg-brand-muted/70 transition-colors">Copy</button>
            </div>
            <div className="bg-brand-bg p-3 rounded-md text-brand-subtle">{content}</div>
        </div>
    );
  };


  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2 text-brand-text">Content Optimizer</h2>
      <p className="text-brand-subtle mb-8">Get AI-powered titles, descriptions, and tags to maximize your video's reach.</p>

      <div className="bg-brand-surface p-6 rounded-lg shadow-xl space-y-4">
        <div>
          <label htmlFor="videoTopic" className="block text-sm font-medium text-brand-subtle mb-2">Describe your video topic</label>
          <textarea
            id="videoTopic"
            rows={3}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., A tutorial on how to make the perfect sourdough bread at home, including tips for beginners."
            className="w-full bg-brand-bg border border-brand-muted rounded-md px-3 py-2 text-brand-text focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
          />
        </div>
        <button
          onClick={handleOptimize}
          disabled={isLoading}
          className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-500 transition-colors duration-300 disabled:bg-brand-muted disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? <Loader /> : '🚀 Optimize Content'}
        </button>
        {error && <p className="text-red-400 text-center">{error}</p>}
      </div>

      {result && (
        <Card className="mt-8">
            <h3 className="text-2xl font-bold mb-6 text-brand-text">Optimization Suggestions</h3>
            <CopyableField title="Optimized Title" content={result.title} />
            <CopyableField title="Optimized Description" content={result.description} />
             <div>
                <h4 className="text-lg font-semibold text-brand-text mb-2">Suggested Tags</h4>
                <div className="flex flex-wrap gap-2">
                    {result.tags.map((tag, index) => (
                        <span key={index} className="bg-brand-muted text-brand-text px-3 py-1 rounded-full text-sm">{tag}</span>
                    ))}
                </div>
            </div>
        </Card>
      )}
    </div>
  );
};

export default Optimizer;
