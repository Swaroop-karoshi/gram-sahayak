'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/lib/localization/routing';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const t = useTranslations('auth');
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setMsg('Supabase is not configured yet. Continuing in local guest/demo mode.');
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    router.push('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle>{t('loginTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleLogin} className="space-y-4">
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
            <div className="space-y-1.5">
              <Label htmlFor="password">{t('password')}</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {msg && <p className="text-sm font-medium text-amber-800">{msg}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {t('signIn')}
            </Button>
          </form>

          <div className="flex justify-between text-sm pt-2">
            <Link href="/register" className="text-forest-700 font-semibold hover:underline">
              {t('signUp')}
            </Link>
            <Link href="/forgot-password" className="text-muted-foreground hover:underline">
              {t('forgotPassword')}
            </Link>
          </div>

          <div className="pt-2 border-t border-forest-100">
            <Link href="/find-schemes">
              <Button variant="outline" className="w-full">
                {t('guestContinue')}
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
