"use client";
import React from 'react';
import {
  Sprout,
  Zap,
  Target,
  Clock,
  Settings,
  Crown,
  Play,
  ChevronRight,
  ArrowLeft,
  Trophy,
  Star,
  CheckCircle2,
  Sparkles,
  HardDrive,
  Cpu,
  Server,
  Monitor,
  Keyboard,
  Mouse,
  Speaker,
  Printer,
  Laptop
} from 'lucide-react';

export const SeedlingIcon = ({ className = "w-6 h-6 text-green-500" }) => (
  <Sprout className={className} />
);

export const LightningIcon = ({ className = "w-5 h-5 text-yellow-500" }) => (
  <Zap className={className} />
);

export const TargetIcon = ({ className = "w-5 h-5 text-red-500" }) => (
  <Target className={className} />
);

export const ClockIcon = ({ className = "w-5 h-5 text-green-500" }) => (
  <Clock className={className} />
);

export const GearIcon = ({ className = "w-4 h-4" }) => (
  <Settings className={className} />
);

export const CrownIcon = ({ className = "w-5 h-5 text-yellow-500" }) => (
  <Crown className={className} />
);

export const PlayIcon = ({ className = "w-4 h-4" }) => (
  <Play className={className} />
);

export const ChevronRightIcon = ({ className = "w-4 h-4" }) => (
  <ChevronRight className={className} />
);

export const ArrowLeftIcon = ({ className = "w-5 h-5" }) => (
  <ArrowLeft className={className} />
);

export const TrophyIcon = ({ className = "w-6 h-6 text-amber-500" }) => (
  <Trophy className={className} />
);

export const StarIcon = ({ className = "w-5 h-5 text-yellow-400" }) => (
  <Star className={className} />
);

export const CheckCircleIcon = ({ className = "w-5 h-5 text-green-500" }) => (
  <CheckCircle2 className={className} />
);

export const SparklesIcon = ({ className = "w-5 h-5 text-yellow-500" }) => (
  <Sparkles className={className} />
);

/* Computer Parts & Hardware Icons from lucide-react */
export const HddIcon = ({ className = "w-8 h-8" }) => (
  <HardDrive className={className} />
);

export const CpuIcon = ({ className = "w-8 h-8" }) => (
  <Cpu className={className} />
);

export const CaseIcon = ({ className = "w-8 h-8" }) => (
  <Server className={className} />
);

export const MonitorIcon = ({ className = "w-8 h-8" }) => (
  <Monitor className={className} />
);

export const KeyboardIcon = ({ className = "w-8 h-8" }) => (
  <Keyboard className={className} />
);

export const MouseIcon = ({ className = "w-8 h-8" }) => (
  <Mouse className={className} />
);

export const SpeakersIcon = ({ className = "w-8 h-8" }) => (
  <Speaker className={className} />
);

export const PrinterIcon = ({ className = "w-8 h-8" }) => (
  <Printer className={className} />
);

export const LaptopIcon = ({ className = "w-8 h-8" }) => (
  <Laptop className={className} />
);

/* Google OAuth Logo */
export const GoogleIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24">
    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.3 8.9 5 12 5z" />
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
    <path fill="#FBBC05" d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.4C.6 9.4 0 10.9 0 12.5s.6 3.1 1.6 5.1l3.7-2.8z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5.1L1.6 17.1C3.5 20.9 7.4 24 12 24z" />
  </svg>
);
