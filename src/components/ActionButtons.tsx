import React from 'react';
import { Sparkles, Share2, Settings } from 'lucide-react';

interface ActionButtonsProps {
  onGetFortune: () => void;
  onShare: () => void;
  onPersonalize: () => void;
  hasCurrentFortune: boolean;
  isGenerating: boolean;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  onGetFortune,
  onShare,
  onPersonalize,
  hasCurrentFortune,
  isGenerating,
}) => {
  return (
    <div className="space-y-4">
      <button
        onClick={onGetFortune}
        disabled={isGenerating}
        className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Sparkles className="w-5 h-5" />
        <span>{isGenerating ? 'Generating...' : 'Get Fortune'}</span>
      </button>

      {hasCurrentFortune && (
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onShare}
            className="btn-accent flex items-center justify-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>

          <button
            onClick={onPersonalize}
            className="btn-secondary flex items-center justify-center space-x-2"
          >
            <Settings className="w-4 h-4" />
            <span>Personalize</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ActionButtons;