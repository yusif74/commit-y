import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { sessionRole } from '../../auth/session.js'

// Route guard: internal pages need a signed-in session of the matching
// role. Direct URL access without one goes to sign-in, remembering the
// intended page so sign-in can return there. Front-end guard only —
// see src/auth/session.js for the backend TODO.
function RequireSession({ role }) {
  const location = useLocation()
  if (sessionRole() !== role) {
    return (
      <Navigate
        to="/signin"
        replace
        state={{ from: location.pathname, intendedRole: role }}
      />
    )
  }
  return <Outlet />
}

export default RequireSession
