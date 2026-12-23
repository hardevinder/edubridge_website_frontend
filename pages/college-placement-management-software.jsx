import FeaturePage from '../components/higher-ed/FeaturePage';
import PlacementBoard from '../components/college/PlacementBoard';
import { higherEdPages } from '../data/higherEdPages';

// The content is read only here, so the other pages' text stays out of the browser bundle.
export function getStaticProps() {
  return { props: { page: higherEdPages.placement } };
}

export default function Page({ page }) {
  return <FeaturePage page={page} demo={<PlacementBoard />} />;
}
