import { Link } from '@/lib/localization/routing';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
      <h1 className="text-4xl font-extrabold text-forest-900">404</h1>
      <p className="text-muted-foreground">Page not found / ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ.</p>
      <Link href="/">
        <Button>Go Home / ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ</Button>
      </Link>
    </div>
  );
}
