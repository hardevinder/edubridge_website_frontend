import {
  Backpack, BadgeCheck, BedDouble, BookOpen, BookUser, Briefcase, Building2, BusFront, CalendarRange, ClipboardCheck, DoorOpen, Files, GraduationCap, Handshake, HeartHandshake,
  HeartPulse, Landmark, Library, Navigation, Network, PhoneCall, Presentation, Settings2, ShieldCheck, Smartphone, UserCog, UserPlus, UsersRound, Wallet, Warehouse,
} from 'lucide-react';

export const roleIcons = {
  management: Building2, principal: Landmark, 'vice-principal': UserCog, admin: Settings2, coordinator: CalendarRange, hod: Network, teacher: BookOpen, 'class-teacher': BookUser,
  'college-faculty': Presentation, examination: ClipboardCheck, 'school-counsellor': HeartHandshake, 'front-office': DoorOpen, admission: UserPlus, 'admission-counsellor': PhoneCall,
  accounts: Wallet, hr: UsersRound, library: Library, transport: BusFront, driver: Navigation, inventory: Warehouse, security: ShieldCheck, 'health-staff': HeartPulse,
  'iqac-coordinator': BadgeCheck, 'naac-coordinator': Files, 'placement-officer': Briefcase, 'alumni-coordinator': Handshake, 'hostel-warden': BedDouble, student: Backpack,
  parent: GraduationCap, 'student-parent': Smartphone,
};
