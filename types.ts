import React from 'react';

export interface AppFeature {
  id: string;
  title: string;
  description: string;
  path: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  keyFeatures: string[];
  imagePreview: React.ComponentType<any>;
}
