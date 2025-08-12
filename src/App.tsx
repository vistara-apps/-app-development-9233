import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import FortuneDisplay from './components/FortuneDisplay';
import ActionButtons from './components/ActionButtons';
import PersonalizationModal from './components/PersonalizationModal';
import { useFortuneGeneration } from './hooks/useFortuneGeneration';
import { useOnchainStorage } from './hooks/useOnchainStorage';
import { useFarcasterSharing } from './hooks/useFarcasterSharing';
import { usePaymentContext } from './hooks/usePaymentContext';
import { Fortune } from './types';

function App() {
  const [currentFortune, setCurrentFortune] = useState<Fortune | null>(null);
  const [isPersonalizationOpen, setIsPersonalizationOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasPersonalization, setHasPersonalization] = useState(false);

  const { generateFortune } = useFortuneGeneration();
  const { storeFortune } = useOnchainStorage();
  const { shareToFarcaster } = useFarcasterSharing();
  const { createSession } = usePaymentContext();

  const handleGetFortune = async () => {
    setIsGenerating(true);
    try {
      const fortune = await generateFortune();
      const storedFortune = await storeFortune(fortune);
      setCurrentFortune(storedFortune);
    } catch (error) {
      console.error('Error getting fortune:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleShare = async () => {
    if (!currentFortune) return;
    try {
      await shareToFarcaster(currentFortune);
    } catch (error) {
      console.error('Error sharing fortune:', error);
    }
  };

  const handlePersonalize = async () => {
    try {
      await createSession();
      setHasPersonalization(true);
      setIsPersonalizationOpen(true);
    } catch (error) {
      console.error('Error with personalization payment:', error);
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Header />
        
        <main className="space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-display">Onchain Fortunes</h1>
            <p className="text-body text-text-secondary max-w-md mx-auto">
              Your daily dose of blockchain wisdom, shareable with the world.
            </p>
          </div>

          <FortuneDisplay 
            fortune={currentFortune} 
            isGenerating={isGenerating}
          />

          <ActionButtons
            onGetFortune={handleGetFortune}
            onShare={handleShare}
            onPersonalize={handlePersonalize}
            hasCurrentFortune={!!currentFortune}
            isGenerating={isGenerating}
          />

          {hasPersonalization && (
            <PersonalizationModal
              isOpen={isPersonalizationOpen}
              onClose={() => setIsPersonalizationOpen(false)}
            />
          )}
        </main>
      </div>
      
      <Toaster 
        position="bottom-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'hsl(220 15% 15%)',
            color: 'hsl(220 15% 95%)',
            border: '1px solid hsl(220 15% 25%)',
          },
        }}
      />
    </div>
  );
}

export default App;