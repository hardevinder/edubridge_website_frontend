import SearchLandingPage from '../components/SearchLandingPage';
import { seoLandingPages } from '../data/seoLandingPages';

export default function Page() {
  return <SearchLandingPage data={seoLandingPages['school-substitution-management-software']} />;
}
