"use client";

import { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from './LanguageProvider';

export default function Footer() {
  const { t } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallButton, setShowInstallButton] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallButton(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setShowInstallButton(false);
    }
    
    setDeferredPrompt(null);
  };

  return (
    <footer className="border-t border-border bg-background mt-auto">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          {t('footer.version')}
        </p>
        
        {showInstallButton && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleInstallClick}
          >
            <Download className="mr-2 h-4 w-4" />
            {t('footer.install')}
          </Button>
        )}
      </div>
    </footer>
  );
}

