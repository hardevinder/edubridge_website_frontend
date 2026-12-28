// The NAAC and IQAC product demo. Name, date, length and chapter times are from the public YouTube page (checked 2026-12-28).
// VideoObject data and the sitemap entry belong to /naac-record-keeping-software only, so one page is the video's home.
export const naacVideo = {
  id: 'kTF-oCUxVtU',
  name: 'NAAC & IQAC Management Software for Colleges | Complete ERP Demo | EduBridge ERP',
  title: 'NAAC & IQAC Management – Complete Product Demo',
  description: 'See how EduBridge College ERP helps colleges and universities manage NAAC and IQAC work in one connected platform, from evidence collection to SSR and AQAR draft preparation.',
  poster: '/images/higher-ed/video-naac-iqac.webp',
  thumbnail: 'https://i.ytimg.com/vi/kTF-oCUxVtU/maxresdefault.jpg',
  embed: 'https://www.youtube-nocookie.com/embed/kTF-oCUxVtU',
  date: '2026-12-27T23:39:48-08:00',
  sec: 583,
};

export const clock = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;

// [start in seconds, title, text]. The start times are chapters of the video.
export const naacVideoParts = [
  [52, 'NAAC criteria and metrics management', 'Accreditation cycles, metric owners and verified progress.'],
  [113, 'IQAC meetings and action taken reports', 'The committee, agendas, minutes and follow-ups.'],
  [184, 'Digital evidence repository', 'Search supporting documents and see their change history.'],
  [283, 'Research and faculty development', 'FDP records, publications, projects and grants.'],
  [329, 'Student support and progression', 'Student 360, clubs and scholarships.'],
  [520, 'SSR and AQAR documentation preparation', 'Drafts and workbooks for your team to review and complete.'],
];

export const videoSchema = (org) => ({
  '@type': 'VideoObject', '@id': 'https://www.edubridgeerp.in/naac-record-keeping-software#video', name: naacVideo.name, description: naacVideo.description,
  thumbnailUrl: [naacVideo.thumbnail], uploadDate: naacVideo.date, duration: `PT${Math.floor(naacVideo.sec / 60)}M${naacVideo.sec % 60}S`, embedUrl: naacVideo.embed, publisher: org, inLanguage: 'en',
});
