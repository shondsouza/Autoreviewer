import { lazy } from 'react';
import { Navigate, useLocation, useOutletContext } from 'react-router-dom';

// Keep dashboard code out of the landing page bundle.
const Dashboard = lazy(() => import('./Dashboard.jsx'));

/** An expired session on a returning visit belongs back on the landing page. */
export function DashboardPage() {
  const { me } = useOutletContext() ?? {};
  const { state } = useLocation();
  if (me && !me.user) return <Navigate to={state?.fromHome ? '/' : '/demo'} replace />;
  return <Dashboard title="Dashboard" />;
}

/**
 * "/demo": the dashboard showing the public demo repository. The API scopes data to the
 * signed-in user, so a signed-in user is sent to their own dashboard instead.
 */
export function DemoPage() {
  const { me } = useOutletContext() ?? {};
  if (me?.user) return <Navigate to="/dashboard" replace />;
  return <Dashboard title="Live demo" demo />;
}
