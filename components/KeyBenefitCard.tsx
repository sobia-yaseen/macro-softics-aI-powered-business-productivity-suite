import React from 'react';

interface KeyBenefitCardProps {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

const KeyBenefitCard: React.FC<KeyBenefitCardProps> = ({ icon: Icon, title, description }) => {
  return (
    <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-zinc-200">
      <div className="flex justify-center items-center mb-4">
        <div className="bg-indigo-100 rounded-full p-4">
          <Icon className="w-8 h-8 text-indigo-600" />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-zinc-900 mb-2">{title}</h3>
      <p className="text-zinc-500">{description}</p>
    </div>
  );
};

export default KeyBenefitCard;