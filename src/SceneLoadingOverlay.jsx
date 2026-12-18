import { useEffect, useState } from 'react';
import vertexLogo from './assets/vertex-workforce-logo.png';

function SceneLoadingOverlay({ isLoading }) {
  const [minimumLoadingTimeElapsed, setMinimumLoadingTimeElapsed] = useState(false);
  const shouldShowLoader = isLoading || !minimumLoadingTimeElapsed;

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setMinimumLoadingTimeElapsed(true), 900);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!shouldShowLoader) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050814]/95 backdrop-blur-md">
      <div role="status" aria-label="Loading page" className="flex flex-col items-center gap-6">
        <img src={vertexLogo} alt="" className="w-48 object-contain sm:w-56" />
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-slate-400/30 border-t-[#00f0ff] motion-reduce:animate-none" />
        <p className="text-sm font-medium tracking-wide text-slate-300">Preparing your experience...</p>
      </div>
    </div>
  );
}

export default SceneLoadingOverlay;
