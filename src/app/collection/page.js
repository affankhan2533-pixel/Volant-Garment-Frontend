import { Suspense } from 'react';
import CollectionContent from './CollectionContent.jsx';

export const metadata = {
  title: 'Collection — Luxury Shirts',
  description: 'Browse our full collection of premium luxury shirts.',
};

export default function CollectionPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#C8A96B] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <CollectionContent />
    </Suspense>
  );
}
