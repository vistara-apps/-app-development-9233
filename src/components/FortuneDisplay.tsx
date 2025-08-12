import React from 'react';
import { Fortune } from '../types';
import FortuneCard from './FortuneCard';

interface FortuneDisplayProps {
  fortune: Fortune | null;
  isGenerating: boolean;
}

const FortuneDisplay: React.FC<FortuneDisplayProps> = ({ fortune, isGenerating }) => {
  if (isGenerating) {
    return (
      <div className="card animate-pulse">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-body text-text-secondary">Generating your fortune...</p>
        </div>
      </div>
    );
  }

  if (!fortune) {
    return (
      <div className="card text-center">
        <p className="text-body text-text-secondary">
          Click "Get Fortune" to receive your daily blockchain wisdom.
        </p>
      </div>
    );
  }

  return <FortuneCard fortune={fortune} variant="default" />;
};

export default FortuneDisplay;