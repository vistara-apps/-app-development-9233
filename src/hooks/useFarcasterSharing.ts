import { useState } from 'react';
import { Fortune } from '../types';
import toast from 'react-hot-toast';

export function useFarcasterSharing() {
  const [isSharing, setIsSharing] = useState(false);

  const shareToFarcaster = async (fortune: Fortune) => {
    setIsSharing(true);
    
    try {
      // Create a shareable URL with the fortune data
      const shareUrl = `${window.location.origin}/fortune/${fortune.fortune_id}`;
      
      // Create the frame payload for Farcaster
      const frameData = {
        'fc:frame': 'vNext',
        'fc:frame:image': `${window.location.origin}/api/fortune-image/${fortune.fortune_id}`,
        'fc:frame:button:1': 'Get My Fortune',
        'fc:frame:post_url': `${window.location.origin}/api/frame/generate`,
        'og:title': 'Onchain Fortune',
        'og:description': `"${fortune.message}"`,
      };

      // In a real implementation, this would integrate with Farcaster's casting API
      // For now, we'll copy the fortune text to clipboard for easy sharing
      const shareText = `🔮 ${fortune.message}\n\nGenerated onchain with Onchain Fortunes\n${shareUrl}`;
      
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareText);
        toast.success('Fortune copied to clipboard! Share it on Farcaster.');
      } else {
        // Fallback for non-secure contexts
        const textArea = document.createElement("textarea");
        textArea.value = shareText;
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
          document.execCommand('copy');
          toast.success('Fortune copied to clipboard! Share it on Farcaster.');
        } catch (err) {
          toast.error('Unable to copy to clipboard');
        }
        document.body.removeChild(textArea);
      }
      
    } catch (error) {
      console.error('Error sharing to Farcaster:', error);
      toast.error('Failed to prepare fortune for sharing');
    } finally {
      setIsSharing(false);
    }
  };

  return { shareToFarcaster, isSharing };
}