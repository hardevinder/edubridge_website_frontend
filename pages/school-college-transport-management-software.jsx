import SearchLandingPage from '../components/SearchLandingPage';
import { seoLandingPages } from '../data/seoLandingPages';
import TransportLanding from '../components/transport/TransportLanding';

export default function Page() {
  const data = seoLandingPages['school-college-transport-management-software'];
  return <SearchLandingPage data={data}><TransportLanding data={data} /></SearchLandingPage>;
}
