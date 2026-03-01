import {
  Brain,
  CheckCircle2,
  Search,
  Calendar,
  FileEdit,
  RefreshCw,
  ClipboardList,
  Map,
  Trophy,
  Cloud,
  Settings,
  Zap,
  Shield,
  Target,
  BarChart3,
  Mail,
  Lightbulb,
  Flag,
  Diamond,
  RotateCcw,
  Check,
  X,
  Sun,
  Moon,
  Menu,
  Wifi,
  Globe,
  type LucideProps,
} from "lucide-react";

/**
 * Every icon we use across the app, keyed by a semantic name.
 * This is the single source of truth for the emoji → SVG mapping.
 */
const iconMap = {
  brain: Brain,
  "check-circle": CheckCircle2,
  search: Search,
  calendar: Calendar,
  "file-edit": FileEdit,
  "refresh-cw": RefreshCw,
  "clipboard-list": ClipboardList,
  map: Map,
  trophy: Trophy,
  cloud: Cloud,
  settings: Settings,
  zap: Zap,
  shield: Shield,
  target: Target,
  "bar-chart": BarChart3,
  mail: Mail,
  lightbulb: Lightbulb,
  flag: Flag,
  diamond: Diamond,
  "rotate-ccw": RotateCcw,
  check: Check,
  x: X,
  sun: Sun,
  moon: Moon,
  menu: Menu,
  wifi: Wifi,
  globe: Globe,
} as const;

export type IconName = keyof typeof iconMap;

interface IconProps extends LucideProps {
  name: IconName;
}

/**
 * Unified icon component. Wraps Lucide with consistent defaults.
 *
 * ```tsx
 * <Icon name="brain" className="text-primary" />
 * ```
 */
export function Icon({ name, size = 18, strokeWidth = 1.75, ...rest }: IconProps) {
  const Component = iconMap[name];
  return <Component size={size} strokeWidth={strokeWidth} {...rest} />;
}

// Re-export raw icons for cases where you need the component directly
export {
  Brain,
  CheckCircle2,
  Search,
  Calendar,
  FileEdit,
  RefreshCw,
  ClipboardList,
  Map,
  Trophy,
  Cloud,
  Settings,
  Zap,
  Shield,
  Target,
  BarChart3,
  Mail,
  Lightbulb,
  Flag,
  Diamond,
  RotateCcw,
  Check,
  X,
  Sun,
  Moon,
  Menu,
  Wifi,
  Globe,
};
