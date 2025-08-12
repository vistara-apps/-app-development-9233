import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="flex justify-between items-center mb-8">
      <div className="flex items-center space-x-2">
        <Sparkles className="w-8 h-8 text-accent" />
        <span className="text-heading font-bold">Fortunes</span>
      </div>
      
      <ConnectButton />
    </header>
  );
};

export default Header;