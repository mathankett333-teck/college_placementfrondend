import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getApplications, createApplication, updateApplication, deleteApplication } from '../utils/api.js';

function ApplicationPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [newApplication, setNewApplication] = useState({ jobId: '', coverLetter: '' });

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await getApplications();
        setApplications(res.data);
      } catch (error) {
        console.error('Error fetching applications:', error);
      }
    };
    fetchApplications();
  }, []);

  const handleCreateApplication = async () => {
    try {
      const res = await createApplication(newApplication);
      // Check if res.data is an object or contains the application
      const newApp = res.data._id ? res.data : res.data.application || res.data;
      if (newApp && newApp._id) {
        setApplications([...applications, newApp]);
        setNewApplication({ jobId: '', coverLetter: '' });
      } else {
        console.error('Unexpected response format:', res.data);
        alert('Unexpected server response. Please try again.');
      }
    } catch (error) {
      console.error('Error creating application:', error.response?.data || error.message);
      alert('Error submitting application. Check console for details.');
    }
  };

  const handleUpdateApplication = async (id) => {
    try {
      const res = await updateApplication(id, { status: 'hired' });
      setApplications(applications.map(app => app._id === id ? res.data : app));
    } catch (error) {
      alert('Error updating application');
    }
  };

  const handleDeleteApplication = async (id) => {
    console.log('Deleting application with ID:', id); // Debug log
    try {
      await deleteApplication(id);
      setApplications(applications.filter(app => app._id !== id));
    } catch (error) {
      alert('Error deleting application');
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Applications</h2>
        {user.role === 'student' && (
          <div className="mb-6 p-4 border rounded-lg">
            <h3 className="text-lg font-bold mb-2">Submit New Application</h3>
            <input
              type="text"
              placeholder="Job ID"
              className="w-full p-2 mb-2 border rounded"
              value={newApplication.jobId}
              onChange={(e) => setNewApplication({ ...newApplication, jobId: e.target.value })}
            />
            <textarea
              placeholder="Cover Letter"
              className="w-full p-2 mb-2 border rounded"
              value={newApplication.coverLetter}
              onChange={(e) => setNewApplication({ ...newApplication, coverLetter: e.target.value })}
            />
            <button onClick={handleCreateApplication} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Submit
            </button>
          </div>
        )}
        <div className="space-y-4">
          {applications.length === 0 ? (
            <p>No applications found.</p>
          ) : (
            applications.map((app) => (
              <div key={app._id} className="p-4 border rounded-lg">
                <h3 className="text-lg font-bold">Application for {app.job?.title || 'Unknown Job'}</h3>
                <p>Status: {app.status}</p>
                <p>Submitted: {new Date(app.submittedAt).toLocaleDateString()}</p>
                {(user.role === 'company' || user.role === 'admin') && (
                  <div className="mt-2 space-x-2">
                    <button
                      onClick={() => handleUpdateApplication(app._id)}
                      className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                    >
                      Update Status
                    </button>
                    <button
                      onClick={() => handleDeleteApplication(app._id)}
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ApplicationPage;