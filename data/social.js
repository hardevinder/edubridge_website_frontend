// The official EduBridge ERP social profiles. Change a link here and it changes across the whole site.
// profile: the plain profile address, used in structured data. href: the address people open.
export const socialLinks = [
  {
    id: 'facebook',
    name: 'Facebook',
    action: 'Follow Us',
    label: 'Follow EduBridge ERP on Facebook (opens in a new tab)',
    profile: 'https://www.facebook.com/profile.php?id=61597881677440',
    href: 'https://www.facebook.com/profile.php?id=61597881677440',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    action: 'Connect with Us',
    label: 'Connect with EduBridge ERP on LinkedIn (opens in a new tab)',
    profile: 'https://www.linkedin.com/company/edu-bridge-erp/',
    href: 'https://www.linkedin.com/company/edu-bridge-erp/',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    action: 'Subscribe Now',
    label: 'Subscribe to EduBridge ERP on YouTube (opens in a new tab)',
    profile: 'https://www.youtube.com/@EduBridgeERP',
    href: 'https://www.youtube.com/@EduBridgeERP?sub_confirmation=1',
  },
];

// For the sameAs property of the Organization structured data.
export const socialProfiles = socialLinks.map((x) => x.profile);

// For "more videos" links, which should not open the subscribe prompt.
export const youtubeChannel = socialLinks.find((x) => x.id === 'youtube').profile;
