
import React from 'react';

export const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center space-y-2">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-400"></div>
    <span className="text-slate-400">Analyzing...</span>
  </div>
);
