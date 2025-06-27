import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="text-lg font-bold">
        <Link to={`/${user?.role}-dashboard`}>Placement System</Link>
      </div>
      <div className="space-x-4">
        {user && (
          <>
            <Link to="/jobs" className="hover:underline">Jobs</Link>
            <Link to="/applications" className="hover:underline">Applications</Link>
            <Link to="/interviews" className="hover:underline">Interviews</Link>
            <Link to="/placement-drives" className="hover:underline">Placement Drives</Link>
            {user.role === 'student' && (
              <Link to="/academic-records" className="hover:underline">Academic Records</Link>
            )}
            <button onClick={logout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;