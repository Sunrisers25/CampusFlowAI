import React from 'react';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
}

export const KPICard: React.FC<KPICardProps> = ({ title, value, icon, description }) => {
  return (
    <div className="bg-card p-5 rounded-xl border shadow-sm hover:shadow-md hover:border-border/80 transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
      </div>
      <h3 className="text-3xl font-black text-foreground mb-1">{value}</h3>
      <p className="text-sm font-medium text-muted-foreground">{title}</p>
      {description && <p className="text-xs text-muted-foreground mt-2">{description}</p>}
    </div>
  );
};
