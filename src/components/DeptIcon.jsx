import { BarChart3, BookOpen, Briefcase, Camera, ClipboardList, Compass, Crown, GraduationCap, HeartHandshake, Megaphone, MessageSquareHeart, Presentation, Sparkles, Target, UserCheck, Users } from 'lucide-react';

const icons = { BarChart3, BookOpen, Briefcase, Camera, ClipboardList, Compass, Crown, GraduationCap, HeartHandshake, Megaphone, MessageSquareHeart, Presentation, Sparkles, Target, UserCheck, Users };

export default function DeptIcon({ name, size = 22 }) {
  const Icon = icons[name] || Users;
  return <Icon size={size} strokeWidth={1.8} />;
}
