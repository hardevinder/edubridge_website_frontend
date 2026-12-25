// Modules that have their own dedicated page. /modules/<slug> redirects (301) there, so cards link straight to it.
export const movedModules = {
  'branded-mobile-apps': '/branded-mobile-apps-for-schools-colleges',
  'teacher-substitution': '/teacher-substitution-management-software',
  'report-builder': '/school-college-report-builder-software',
  'online-classes': '/online-class-management-software',
};
export const moduleHref = (slug) => movedModules[slug] || `/modules/${slug}`;
