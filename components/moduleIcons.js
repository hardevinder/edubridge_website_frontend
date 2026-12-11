import {
  BookOpen, Building2, Bus, ClipboardList, GraduationCap, Landmark, Layers3, MessagesSquare, Sparkles, UserPlus, Users, Warehouse,
} from 'lucide-react';

export const catIcons = {
  platform: Building2, academics: BookOpen, exams: ClipboardList, students: GraduationCap, admissions: UserPlus,
  finance: Landmark, hr: Users, transport: Bus, operations: Warehouse, communication: MessagesSquare, 'ai-apps': Sparkles,
};

export const iconFor = (categoryId) => catIcons[categoryId] || Layers3;
