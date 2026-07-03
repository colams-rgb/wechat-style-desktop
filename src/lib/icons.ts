import {
  MessageCircle,
  CheckSquare,
  Settings,
  Sliders,
  Home,
  Users,
  FileText,
  Calendar,
  Bell,
  Mail,
  Music,
  Image,
  Folder,
  Search,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  MessageCircle,
  CheckSquare,
  Settings,
  Sliders,
  Home,
  Users,
  FileText,
  Calendar,
  Bell,
  Mail,
  Music,
  Image,
  Folder,
  Search,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] || MessageCircle;
}

export const availableIcons = Object.keys(iconMap);
