'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/localization/routing';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export default function ForgotPasswordPage() {
  const t = useTranslations('auth');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState<string | null>(null);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setMsg('Supabase not configured in local demo mode.');
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    setMsg(error ? error.message : 'Password reset link sent if account exists.');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle>{t('forgotPassword')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleReset} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">{t('email')}</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {msg && <p className="text-sm text-forest-800">{msg}</p>}
            <Button type="submit" className="w-full">
              {t('magicLink')}
            </Button>
          </form>
          <Link href="/login" className="block text-center text-sm text-forest-700 hover:underline">
            {t('signIn')}
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
