import FeaturePage, { collegeDemo } from '../components/higher-ed/FeaturePage';
import AccreditationWorkspace from '../components/higher-ed/AccreditationWorkspace';
import { NaacVideoSection } from '../components/higher-ed/NaacVideo';
import EvidenceFinder from '../components/higher-ed/EvidenceFinder';
import { qualitySteps } from '../data/accreditation';
import { higherEdPages } from '../data/higherEdPages';
import { videoSchema } from '../data/naacVideo';

const videoData = videoSchema({ '@id': 'https://www.edubridgeerp.in/#organization' });

// The content is read only here, so the other pages' text stays out of the browser bundle.
export function getStaticProps() {
  return { props: { page: { ...higherEdPages.naac, flow: qualitySteps } } };
}

export default function Page({ page }) {
  return <FeaturePage page={page} video={<NaacVideoSection place="naac_software" onDemo={() => collegeDemo('naac_software_video')} />} videoData={videoData} demo={<AccreditationWorkspace />}><EvidenceFinder /></FeaturePage>;
}
