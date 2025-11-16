import React from 'react';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

interface FeatureChipProps {
  text: string;
}

export const FeatureChip: React.FC<FeatureChipProps> = ({ text }) => {
  return (
    <div className="inline-flex items-center px-4 py-2 bg-[#0b3728]/15 border border-transparent rounded-full text-sm font-medium text-[#0b3728] transition-all duration-300 hover:bg-[#0b3728]/20 hover:shadow-sm">
      <CheckCircleIcon className="w-4 h-4 mr-2 text-[#0b3728]" />
      {text}
    </div>
  );
};