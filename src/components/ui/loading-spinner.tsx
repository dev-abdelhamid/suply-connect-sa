import React from 'react';
import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  className 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex items-center justify-center">
      <div 
        className={cn(
          'suply-loader border-2 border-transparent border-t-primary rounded-full animate-spin',
          sizeClasses[size],
          className
        )}
      />
    </div>
  );
};

export const SuplyLoader: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-primary/20 rounded-full animate-spin mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
          </div>
          <div className="text-gradient text-xl font-semibold">سبلاي</div>
          <div className="text-muted-foreground text-sm mt-2">جاري التحميل...</div>
        </div>
      </div>
    </div>
  );
};