'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { ThumbsUp, ThumbsDown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FeedbackWidgetProps {
  contextType: 'results' | 'scheme' | 'assistant' | 'general';
  contextId?: string;
}

export function FeedbackWidget({ contextType, contextId }: FeedbackWidgetProps) {
  const locale = useLocale() as 'en' | 'kn';
  const [submitted, setSubmitted] = useState<boolean | null>(null);

  const sendFeedback = async (isHelpful: boolean) => {
    setSubmitted(isHelpful);
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          context_type: contextType,
          context_id: contextId,
          is_helpful: isHelpful,
          locale,
        }),
      });
    } catch {
      // Non-blocking feedback
    }
  };

  if (submitted !== null) {
    return (
      <div className="inline-flex items-center gap-2 rounded-xl bg-forest-50 px-4 py-2 text-sm font-semibold text-forest-800 border border-forest-200">
        <Check className="h-4 w-4 text-green-700" aria-hidden="true" />
        <span>
          {locale === 'kn' ? 'ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗೆ ಧನ್ಯವಾದಗಳು!' : 'Thank you for your feedback!'}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-forest-100 bg-white p-4">
      <span className="text-sm font-semibold text-forest-900">
        {locale === 'kn' ? 'ಈ ಮಾಹಿತಿ ಸಹಾಯಕವಾಗಿದೆಯೇ?' : 'Was this helpful?'}
      </span>
      <div className="flex gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => sendFeedback(true)}
          aria-label="Helpful"
        >
          <ThumbsUp className="h-4 w-4" aria-hidden="true" />
          <span>{locale === 'kn' ? 'ಹೌದು' : 'Yes'}</span>
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => sendFeedback(false)}
          aria-label="Not helpful"
        >
          <ThumbsDown className="h-4 w-4" aria-hidden="true" />
          <span>{locale === 'kn' ? 'ಇಲ್ಲ' : 'No'}</span>
        </Button>
      </div>
    </div>
  );
}
