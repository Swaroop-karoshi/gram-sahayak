'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/localization/routing';
import type { AiChatResponse } from '@/lib/gemini/assistant';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ListenButton } from '@/components/common/ListenButton';
import { FeedbackWidget } from '@/components/common/FeedbackWidget';
import { Send, Mic, ShieldAlert, ExternalLink, Trash2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  structured?: AiChatResponse;
}

function AssistantContent() {
  const locale = useLocale() as 'en' | 'kn';
  const t = useTranslations('assistant');
  const searchParams = useSearchParams();
  const schemeId = searchParams.get('scheme') || undefined;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, locale, schemeId }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        const data = json.data as AiChatResponse;
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: 'assistant', text: data.answer, structured: data },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceAsk = () => {
    setVoiceError(null);
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        locale === 'kn'
          ? 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ.'
          : 'Speech recognition is not supported in this browser.'
      );
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRecognition as any)();
    recognition.lang = locale === 'kn' ? 'kn-IN' : 'en-IN';
    recognition.onresult = (e: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => {
      const transcript = e.results[0]?.[0]?.transcript || '';
      if (transcript) setInput(transcript);
    };
    recognition.onerror = () => {
      setVoiceError(locale === 'kn' ? 'ಧ್ವನಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ' : 'Could not capture voice');
    };
    recognition.start();
  };

  const starters = [t('starter1'), t('starter2'), t('starter3')];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900">{t('title')}</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">{t('subtitle')}</p>
        </div>
        {messages.length > 0 && (
          <Button variant="outline" size="sm" onClick={() => setMessages([])}>
            <Trash2 className="h-4 w-4" />
            <span>{t('clearHistory')}</span>
          </Button>
        )}
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs sm:text-sm text-amber-950 flex items-center gap-2.5">
        <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="font-semibold">{t('privacyWarning')}</span>
      </div>

      {/* Starter Questions */}
      {messages.length === 0 && (
        <div className="grid gap-2.5 sm:grid-cols-3">
          {starters.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => sendMessage(q)}
              className="rounded-2xl border border-forest-200 bg-white p-4 text-left text-sm font-semibold text-forest-900 hover:bg-forest-50 transition-colors min-h-[64px]"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Chat Messages */}
      <div className="space-y-4">
        {messages.map((m) => (
          <Card
            key={m.id}
            className={m.role === 'user' ? 'bg-forest-600 text-white border-forest-600 ml-8' : 'mr-4'}
          >
            <CardContent className="p-4 space-y-3">
              <div className="whitespace-pre-line text-sm sm:text-base leading-relaxed">
                {m.text}
              </div>

              {m.role === 'assistant' && (
                <div className="space-y-3 pt-2 border-t border-forest-100">
                  <ListenButton text={m.text} />

                  {m.structured && m.structured.citations.length > 0 && (
                    <div className="text-xs space-y-1">
                      <div className="font-bold text-forest-800">{t('citations')}:</div>
                      <div className="flex flex-wrap gap-2">
                        {m.structured.citations.map((c) => (
                          <a
                            key={c.schemeId}
                            href={c.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-forest-50 px-2.5 py-1 text-forest-800 hover:underline"
                          >
                            <span>{c.schemeName}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {m.structured && m.structured.suggested_actions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {m.structured.suggested_actions.map((act, i) => (
                        <Link key={i} href={act.href.replace(/^\/(en|kn)/, '')}>
                          <Button size="sm" variant="secondary">
                            {act.label}
                          </Button>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {loading && (
          <div className="rounded-2xl border border-forest-100 bg-white p-4 text-sm text-muted-foreground animate-pulse">
            {locale === 'kn' ? 'ಉತ್ತರವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...' : 'Preparing grounded answer...'}
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex flex-col sm:flex-row gap-2 pt-2"
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t('placeholder')}
          aria-label={t('placeholder')}
          className="flex-1"
        />
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={handleVoiceAsk} aria-label={t('voiceAsk')}>
            <Mic className="h-5 w-5" />
            <span className="sm:hidden">{t('voiceAsk')}</span>
          </Button>
          <Button type="submit" variant="saffron" disabled={loading || !input.trim()}>
            <Send className="h-4 w-4" />
            <span>{t('send')}</span>
          </Button>
        </div>
      </form>
      {voiceError && <p className="text-xs text-amber-800">{voiceError}</p>}

      {messages.length > 0 && <FeedbackWidget contextType="assistant" />}
    </div>
  );
}

export default function AssistantPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-4 py-8">Loading assistant...</div>}>
      <AssistantContent />
    </Suspense>
  );
}
