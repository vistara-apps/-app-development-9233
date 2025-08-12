import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { PersonalizationData } from '../types';

interface PersonalizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (data: PersonalizationData) => void;
}

const PersonalizationModal: React.FC<PersonalizationModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [sentiment, setSentiment] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    const data: PersonalizationData = {
      sentiment: sentiment || undefined,
      customPrompt: customPrompt || undefined,
    };
    onSave?.(data);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-md w-full p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-accent" />
            <h2 className="text-heading">Personalize Your Fortunes</h2>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Preferred Sentiment
            </label>
            <select
              value={sentiment}
              onChange={(e) => setSentiment(e.target.value)}
              className="w-full bg-bg border border-text-secondary/20 rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">Random</option>
              <option value="optimistic">Optimistic</option>
              <option value="wise">Wise</option>
              <option value="humorous">Humorous</option>
              <option value="mysterious">Mysterious</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Custom Prompt (Optional)
            </label>
            <textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Enter a custom theme or topic for your fortunes..."
              className="w-full bg-bg border border-text-secondary/20 rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent resize-none"
              rows={3}
            />
          </div>
        </div>

        <div className="flex space-x-3">
          <button onClick={onClose} className="btn-secondary flex-1">
            Cancel
          </button>
          <button onClick={handleSave} className="btn-accent flex-1">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonalizationModal;