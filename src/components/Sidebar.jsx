import { Link } from 'react-router-dom';

function Sidebar({ role }) {
  return (
    <div className="w-64 bg-gray-100 h-screen p-4">
      <h2 className="text-xl font-bold mb-4">{role.charAt(0).toUpperCase() + role.slice(1)} Menu</h2>
      <ul className="space-y-2">
        <li><Link to={`/${role}-dashboard`} className="block p-2 hover:bg-gray-200 rounded">Dashboard</Link></li>
        {role === 'student' && (
          <>
            <li><Link to="/applications" className="block p-2 hover:bg-gray-200 rounded">My Applications</Link></li>
            <li><Link to="/academic-records" className="block p-2 hover:bg-gray-200 rounded">Academic Records</Link></li>
          </>
        )}
        {role === 'company' && (
          <li><Link to="/jobs" className="block p-2 hover:bg-gray-200 rounded">Manage Jobs</Link></li>
        )}
        {role === 'admin' && (
          <li><Link to="/placement-drives" className="block p-2 hover:bg-gray-200 rounded">Placement Drives</Link></li>
        )}
      </ul>
    </div>
  );
}

export default Sidebar;