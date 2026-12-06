'use client';

import { useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Volume2, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ListenButtonProps {
  text: string;
  className?: string;
}

export function ListenButton({ text, className }: ListenButtonProps) {
  const locale = useLocale();
  const t = useTranslations('app');
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);
  const [fallbackMsg, setFallbackMsg] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggle = () => {
    if (!supported) {
      setFallbackMsg(true);
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale === 'kn' ? 'kn-IN' : 'en-IN';
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={handleToggle}
        className={className}
        aria-pressed={speaking}
      >
        {speaking ? (
          <>
            <Square className="h-4 w-4 text-saffron-500" aria-hidden="true" />
            <span>{t('stopListening')}</span>
          </>
        ) : (
          <>
            <Volume2 className="h-4 w-4 text-forest-700" aria-hidden="true" />
            <span>🔊 {t('listen')}</span>
          </>
        )}
      </Button>
      {fallbackMsg && (
        <span className="text-xs text-amber-800">{t('speechNotSupported')}</span>
      )}
    </div>
  );
}
