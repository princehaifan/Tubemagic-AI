import React, { useState, useCallback, useEffect } from 'react';
import { generateScript } from '../services/geminiService';
import Loader from './common/Loader';

const ScriptWriter: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [length, setLength] = useState('5 minutes');
  const [style, setStyle] = useState('Informative');
  const [model, setModel] = useState('gemini-2.5-flash');
  const [script, setScript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedScriptExists, setSavedScriptExists] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const LOCAL_STORAGE_KEY = 'tubeMagic-savedScript';

  useEffect(() => {
    if (localStorage.getItem(LOCAL_STORAGE_KEY)) {
      setSavedScriptExists(true);
    }
  }, []);

  const handleGenerateScript = useCallback(async () => {
    if (!topic) {
      setError('Please enter a video topic.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setScript('');
    try {
      const generatedScript = await generateScript(topic, length, style, model);
      setScript(generatedScript);
    } catch (err) {
      setError('Failed to generate script. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [topic, length, style, model]);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(script);
  };

  const handleSaveScript = () => {
    if (!script) return;
    localStorage.setItem(LOCAL_STORAGE_KEY, script);
    setSavedScriptExists(true);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  const handleLoadScript = () => {
    const savedScript = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedScript) {
      setScript(savedScript);
      setError(null);
    }
  };

  const handleDeleteScript = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setSavedScriptExists(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2 text-brand-text">AI Script Writer</h2>
      <p className="text-brand-subtle mb-8">Generate a complete video script from a simple topic.</p>

      <div className="bg-brand-surface p-6 rounded-lg shadow-xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-brand-subtle mb-2">Video Topic</label>
            <input
              type="text"
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., 'The history of coffee'"
              className="w-full bg-brand-bg border border-brand-muted rounded-md px-3 py-2 text-brand-text focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
            />
          </div>
          <div>
            <label htmlFor="model" className="block text-sm font-medium text-brand-subtle mb-2">AI Model</label>
            <select
              id="model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full bg-brand-bg border border-brand-muted rounded-md px-3 py-2 text-brand-text focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition appearance-none"
            >
              <option value="gemini-2.5-flash">Gemini 2.5 Flash (Fast & Efficient)</option>
              <option value="gemini-pro-writer">Gemini Pro Writer (Creative & Detailed)</option>
            </select>
          </div>
          <div>
            <label htmlFor="length" className="block text-sm font-medium text-brand-subtle mb-2">Desired Length</label>
            <select
              id="length"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-full bg-brand-bg border border-brand-muted rounded-md px-3 py-2 text-brand-text focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition appearance-none"
            >
              <option>1 minute</option>
              <option>5 minutes</option>
              <option>10 minutes</option>
              <option>15 minutes</option>
            </select>
          </div>
          <div>
            <label htmlFor="style" className="block text-sm font-medium text-brand-subtle mb-2">Content Style</label>
            <select
              id="style"
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full bg-brand-bg border border-brand-muted rounded-md px-3 py-2 text-brand-text focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition appearance-none"
            >
              <option>Informative</option>
              <option>Entertaining</option>
              <option>Educational</option>
              <option>Funny</option>
              <option>Inspirational</option>
            </select>
          </div>
        </div>
        <div className="space-y-4 pt-2">
          <button
            onClick={handleGenerateScript}
            disabled={isLoading}
            className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-500 transition-colors duration-300 disabled:bg-brand-muted disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? <Loader /> : '✨ Generate Script'}
          </button>
          {savedScriptExists && (
            <div className="flex items-center justify-center space-x-4 pt-2">
              <p className="text-sm text-brand-subtle">You have a saved script.</p>
              <button onClick={handleLoadScript} className="text-sm font-semibold text-brand-primary hover:underline transition-colors">Load Script</button>
              <button onClick={handleDeleteScript} className="text-sm font-semibold text-red-500 hover:underline transition-colors">Delete</button>
            </div>
          )}
        </div>
        {error && <p className="text-red-400 text-center">{error}</p>}
      </div>

      {script.trim() && (
        <div className="mt-8 bg-brand-surface p-6 rounded-lg shadow-xl relative">
          <h3 className="text-2xl font-bold mb-4 text-brand-text">Generated Script</h3>
          <div className="absolute top-6 right-6 flex items-center space-x-2">
            <button
              onClick={handleSaveScript}
              disabled={justSaved}
              className={`px-3 py-1 rounded-md text-sm font-medium text-white transition-colors ${
                justSaved
                  ? 'bg-green-500 cursor-default'
                  : 'bg-brand-secondary hover:bg-sky-500'
              }`}
            >
              {justSaved ? 'Saved!' : 'Save Script'}
            </button>
            <button onClick={handleCopy} className="bg-brand-muted text-brand-text px-3 py-1 rounded-md text-sm hover:bg-brand-muted/70 transition-colors">Copy</button>
          </div>
          <div className="prose prose-invert max-w-none text-brand-subtle whitespace-pre-wrap">{script}</div>
        </div>
      )}
    </div>
  );
};

export default ScriptWriter;