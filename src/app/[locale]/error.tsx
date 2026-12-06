'use client';

import { Button } from '@/components/ui/button';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
      <h1 className="text-2xl font-extrabold text-forest-900">
        Something went wrong / ದೋಷ ಕಂಡುಬಂದಿದೆ
      </h1>
      <Button onClick={reset}>Try Again / ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ</Button>
    </div>
  );
}
