import { MessageSquareHeart } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

export function Logo({ collapsed }: { collapsed?: boolean }) {
  if (collapsed) {
    return <MessageSquareHeart className="h-6 w-6 text-primary" />;
  }
  return (
    <div className="flex items-center gap-2">
      <MessageSquareHeart className="h-7 w-7 text-primary" />
      <h1 className="text-xl font-headline font-semibold text-primary">{APP_NAME}</h1>
    </div>
  );
}
