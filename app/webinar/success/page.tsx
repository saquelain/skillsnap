import { Suspense } from 'react';
import WebinarSuccessContent from './WebinarSuccessContent';
import { Loader2 } from 'lucide-react';

export default function WebinarSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white font-poppins flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-orange-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading registration details...</p>
        </div>
      </div>
    }>
      <WebinarSuccessContent />
    </Suspense>
  );
}