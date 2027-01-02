// The one list of role pages: [slug, name, group, where]. The menus, footer, home page, /roles and the sitemap all read it.
// where: both = schools and colleges, school = schools only, college = college edition only.
// Small on purpose: the header loads it on every page. Descriptions are in data/roleCatalog.js, page copy in data/roles/.
export const roleGroups = [
  { id: 'leadership', label: 'Leadership' },
  { id: 'academic', label: 'Academic Staff' },
  { id: 'operations', label: 'Administration' },
  { id: 'college', label: 'College Management' },
  { id: 'community', label: 'Students & Parents' },
];

export const roleNav = [
  ['management', 'Director / Chairman', 'leadership', 'both'],
  ['principal', 'Principal', 'leadership', 'both'],
  ['vice-principal', 'Vice Principal', 'leadership', 'both'],
  ['admin', 'Administrator', 'leadership', 'both'],
  ['coordinator', 'Academic Coordinator', 'academic', 'both'],
  ['hod', 'Head of Department', 'academic', 'both'],
  ['teacher', 'Teacher', 'academic', 'school'],
  ['class-teacher', 'Class Teacher', 'academic', 'school'],
  ['college-faculty', 'College Faculty', 'academic', 'college'],
  ['examination', 'Examination Controller', 'academic', 'both'],
  ['school-counsellor', 'School Counsellor', 'academic', 'school'],
  ['front-office', 'Front Office', 'operations', 'both'],
  ['admission', 'Admission Manager', 'operations', 'both'],
  ['admission-counsellor', 'Admission Counsellor', 'operations', 'both'],
  ['accounts', 'Accountant', 'operations', 'both'],
  ['hr', 'HR Manager', 'operations', 'both'],
  ['library', 'Librarian', 'operations', 'both'],
  ['transport', 'Transport Manager', 'operations', 'both'],
  ['driver', 'Driver', 'operations', 'both'],
  ['inventory', 'Inventory Manager', 'operations', 'both'],
  ['security', 'Security & Gate', 'operations', 'both'],
  ['health-staff', 'School Nurse & Doctor', 'operations', 'school'],
  ['iqac-coordinator', 'IQAC Coordinator', 'college', 'college'],
  ['naac-coordinator', 'NAAC Coordinator', 'college', 'college'],
  ['placement-officer', 'Placement Officer', 'college', 'college'],
  ['alumni-coordinator', 'Alumni Coordinator', 'college', 'college'],
  ['hostel-warden', 'Hostel Warden', 'college', 'college'],
  ['student', 'Student', 'community', 'both'],
  ['parent', 'Parent', 'community', 'both'],
  ['student-parent', 'Family App Access', 'community', 'both'],
];

export const roleHref = (slug) => `/roles/${slug}`;
