import React from 'react';
import { Fortune } from '../types';
import { Clock, Shield, Sparkles } from 'lucide-react';

interface FortuneCardProps {
  fortune: Fortune;
  variant: 'default' | 'shared-cast';
}

const FortuneCard: React.FC<FortuneCardProps> = ({ fortune, variant }) => {
  const isSharedCast = variant === 'shared-cast';
  
  return (
    <div className={`card animate-slide-up ${isSharedCast ? 'border-2 border-accent' : ''}`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className={`w-5 h-5 ${fortune.is_personalized ? 'text-accent' : 'text-primary'}`} />
            <span className="text-sm text-text-secondary">
              {fortune.is_personalized ? 'Personalized Fortune' : 'Daily Fortune'}
            </span>
          </div>
          
          {fortune.onchain_tx_hash && (
            <div className="flex items-center space-x-1">
              <Shield className="w-4 h-4 text-accent" />
              <span className="text-xs text-accent">Onchain</span>
            </div>
          )}
        </div>

        <blockquote className="text-heading font-medium text-text-primary leading-relaxed">
          "{fortune.message}"
        </blockquote>

        <div className="flex items-center space-x-2 text-xs text-text-secondary">
          <Clock className="w-4 h-4" />
          <span>{new Date(fortune.timestamp).toLocaleString()}</span>
          {fortune.onchain_tx_hash && (
            <>
              <span>•</span>
              <span className="font-mono">{fortune.onchain_tx_hash.slice(0, 8)}...</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FortuneCard;