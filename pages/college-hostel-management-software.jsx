import FeaturePage from '../components/higher-ed/FeaturePage';
import HostelBoard from '../components/higher-ed/HostelBoard';
import { higherEdPages } from '../data/higherEdPages';

// The content is read only here, so the other pages' text stays out of the browser bundle.
export function getStaticProps() {
  return { props: { page: higherEdPages.hostel } };
}

export default function Page({ page }) {
  return <FeaturePage page={page} demo={<HostelBoard />} />;
}
