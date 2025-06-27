import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import DashboardCard from '../components/DashboardCard.jsx';
import ReportChart from '../components/ReportChart.jsx';
import { getAdminDashboard, getAdminReport } from '../utils/api.js';

function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState({});
  const [reportData, setReportData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dashRes = await getAdminDashboard();
        const reportRes = await getAdminReport();
        setDashboardData(dashRes.data);
        setReportData(reportRes.data.report);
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
        <Sidebar role="admin" />
        <div className="flex-1 p-6">
          <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <DashboardCard title="Total Applications" value={dashboardData.totalApplications || 0} color="bg-blue-500" />
            <DashboardCard title="Placed Students" value={dashboardData.placedStudents || 0} color="bg-green-500" />
            <DashboardCard title="Success Rate" value={`${dashboardData.successRate || 0}%`} color="bg-purple-500" />
          </div>
          <div className="mt-6">
            <h3 className="text-xl font-bold mb-4">Placement Report</h3>
            <ReportChart data={reportData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;