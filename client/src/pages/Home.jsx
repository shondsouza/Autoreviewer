import { Navigate, useLocation } from 'react-router-dom';
import { signedInHint, useMe } from '../hooks/useMe.js';
import Landing from './Landing.jsx';

function VisitorHome() {
  const { me } = useMe();
  if (me?.user) return <Navigate to="/dashboard" replace />;
  return <Landing me={me} />;
}

// Let the dashboard check the session alongside its data requests on a returning visit.
export default function Home() {
  const { search } = useLocation();
  if (signedInHint() && !new URLSearchParams(search).has('login')) {
    return <Navigate to="/dashboard" replace state={{ fromHome: true }} />;
  }
  return <VisitorHome />;
}
