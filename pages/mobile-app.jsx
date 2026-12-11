import MobileAppPage from '../components/MobileAppPage';
import { solutions } from '../data/solutionPages';
export default function Page(){ return <MobileAppPage data={solutions['mobile-app']} path="/mobile-app" />; }
