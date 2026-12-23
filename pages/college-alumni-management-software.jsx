import FeaturePage from '../components/higher-ed/FeaturePage';
import DegreeCheck from '../components/higher-ed/DegreeCheck';
import { higherEdPages } from '../data/higherEdPages';

// The content is read only here, so the other pages' text stays out of the browser bundle.
export function getStaticProps() {
  return { props: { page: higherEdPages.alumni } };
}

export default function Page({ page }) {
  return <FeaturePage page={page} demo={<DegreeCheck />} />;
}
