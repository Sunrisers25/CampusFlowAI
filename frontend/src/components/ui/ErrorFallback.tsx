import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorFallbackProps {
  message?: string;
}

export const ErrorFallback: React.FC<ErrorFallbackProps> = ({ message = 'Something went wrong.' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center text-destructive">
      <AlertCircle className="w-12 h-12 mb-4" />
      <h2 className="text-xl font-semibold mb-2">Error</h2>
      <p className="text-muted-foreground">{message}</p>
    </div>
  );
};
