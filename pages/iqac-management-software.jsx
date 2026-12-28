import FeaturePage, { collegeDemo } from '../components/higher-ed/FeaturePage';
import AccreditationWorkspace from '../components/higher-ed/AccreditationWorkspace';
import { NaacVideoSection } from '../components/higher-ed/NaacVideo';
import InstitutionMap from '../components/higher-ed/InstitutionMap';
import { qualitySteps } from '../data/accreditation';
import { higherEdPages } from '../data/higherEdPages';

// The content is read only here, so the other pages' text stays out of the browser bundle.
export function getStaticProps() {
  return { props: { page: { ...higherEdPages.iqac, flow: qualitySteps } } };
}

export default function Page({ page }) {
  return <FeaturePage page={page} video={<NaacVideoSection place="iqac_software" onDemo={() => collegeDemo('iqac_software_video')} />} demo={<AccreditationWorkspace start="iqac" />}><InstitutionMap /></FeaturePage>;
}
