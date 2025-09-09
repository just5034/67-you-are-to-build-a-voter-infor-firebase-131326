"use client";

import { icons, LucideProps, HelpCircle } from 'lucide-react';

interface IconProps extends LucideProps {
  name: string;
}

export const Icon = ({ name, color, size, className, ...props }: IconProps) => {
  const LucideIcon = icons[name as keyof typeof icons] || HelpCircle;

  return <LucideIcon color={color} size={size} className={className} {...props} />;
};
