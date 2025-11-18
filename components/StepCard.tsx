import React from 'react';

interface StepCardProps {
  step: number;
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const StepCard: React.FC<StepCardProps> = ({ step, title, description, icon: Icon }) => {
  return (
    <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-zinc-200 h-full">
      <div className="flex justify-center items-center mb-5">
        <div className="relative">
            <div className="bg-indigo-100 rounded-full p-4">
                <Icon className="w-8 h-8 text-indigo-600" />
            </div>
            <div className="absolute -top-2 -right-2 bg-indigo-600 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm border-4 border-white">
                {step}
            </div>
        </div>
      </div>
      <h3 className="text-xl font-semibold text-zinc-900 mb-2">{title}</h3>
      <p className="text-zinc-500 text-sm">{description}</p>
    </div>
  );
};

export default StepCard;