import React from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface ErrorRetryProps {
  message?: string;
  onRetry: () => void;
}

export const ErrorRetry: React.FC<ErrorRetryProps> = ({ 
  message = "Failed to load dashboard data.", 
  onRetry 
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center bg-card border rounded-lg shadow-sm">
      <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-4">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-semibold mb-2">Connection Error</h3>
      <p className="text-muted-foreground mb-6 max-w-md">
        {message} Please ensure the backend services are running and accessible.
      </p>
      <button 
        onClick={onRetry}
        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium"
      >
        <RefreshCcw className="w-4 h-4" />
        Retry Connection
      </button>
    </div>
  );
};
