import {
  Package,
  KeyRound,
  Megaphone,
  ShieldCheck,
  Code2,
  Briefcase,
  Sparkles,
  Bot,
  Globe,
  Layers,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Package,
  KeyRound,
  Megaphone,
  ShieldCheck,
  Code2,
  Briefcase,
  Sparkles,
  Bot,
  Globe,
  Layers,
};

export function CategoryIcon({ name, className }: { name?: string; className?: string }) {
  const Icon = (name && icons[name]) || Package;
  return <Icon className={className} />;
}
