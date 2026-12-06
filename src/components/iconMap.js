import React from 'react';
import {
  BookOpen,
  Calendar,
  Drama,
  GraduationCap,
  HandHeart,
  Handshake,
  Heart,
  HeartHandshake,
  Leaf,
  Music,
  Palette,
  Scale,
  ShieldCheck,
  Smile,
  Sparkles,
  Users,
} from 'lucide-react';

export const iconMap = {
  BookOpen,
  Calendar,
  Drama,
  GraduationCap,
  HandHeart,
  Handshake,
  Heart,
  HeartHandshake,
  Leaf,
  Music,
  Palette,
  Scale,
  ShieldCheck,
  Smile,
  Sparkles,
  Users,
};

export const getIcon = (name, fallback = Sparkles) => iconMap[name] || fallback;

export const renderIcon = (name, props = {}, fallback = Sparkles) => {
  const Icon = iconMap[name] || fallback;
  return React.createElement(Icon, props);
};
