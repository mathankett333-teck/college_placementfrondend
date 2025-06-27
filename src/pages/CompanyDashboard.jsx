import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import DashboardCard from '../components/DashboardCard.jsx';
import { getApplications, getJobs } from '../utils/api.js';

function CompanyDashboard() {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const appRes = await getApplications();
        const jobRes = await getJobs();
        setApplications(appRes.data);
        setJobs(jobRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar role="company" />
        <div className="flex-1 p-6">
          <h2 className="text-2xl font-bold mb-4">Company Dashboard</h2>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <DashboardCard title="Posted Jobs" value={jobs.length} color="bg-blue-500" />
            <DashboardCard title="Applications" value={applications.length} color="bg-green-500" />
            <DashboardCard title="Hired" value={applications.filter(app => app.status === 'hired').length} color="bg-purple-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyDashboard;