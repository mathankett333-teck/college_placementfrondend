// import { useEffect, useState } from 'react';
// import Navbar from '../components/Navbar.jsx';
// import JobList from '../components/JobList.jsx';
// import { useAuth } from '../context/AuthContext.jsx';
// import { getJobs, createJob } from '../utils/api.js';
// import { useForm } from 'react-hook-form';
// import { toast } from 'react-toastify';

// function JobPage() {
//   const { user } = useAuth();
//   const [jobs, setJobs] = useState([]);
//   const { register, handleSubmit, formState: { errors }, reset } = useForm({
//     defaultValues: { title: '', description: '', type: 'full-time' },
//   });

//   useEffect(() => {
//     const fetchJobs = async () => {
//       try {
//         const res = await getJobs();
//         setJobs(res.data);
//       } catch (error) {
//         toast.error('Error fetching jobs. Please try again.');
//       }
//     };
//     fetchJobs();
//   }, []);

//   const handleCreateJob = async (data) => {
//     if (user.role !== 'company') {
//       toast.error('Only companies can post jobs.');
//       return;
//     }
//     const newJob = { ...data, _id: Date.now().toString() };
//     setJobs([...jobs, newJob]);

//     try {
//       const res = await createJob(data);
//       setJobs(jobs.map(j => j._id === newJob._id ? res.data : j));
//       reset();
//       toast.success('Job posted successfully!');
//     } catch (error) {
//       setJobs(jobs.filter(j => j._id !== newJob._id)); // Rollback
//       toast.error('Error creating job. Please try again.');
//     }
//   };

//   return (
//     <div className="flex flex-col h-screen">
//       <Navbar />
//       <div className="flex-1 p-6">
//         <h2 className="text-2xl font-bold mb-4">Jobs</h2>
//         {user.role === 'company' && (
//           <form onSubmit={handleSubmit(handleCreateJob)} className="mb-6 p-4 border rounded-lg">
//             <h3 className="text-lg font-bold mb-2">Post a New Job</h3>
//             <input
//               type="text"
//               placeholder="Job Title"
//               {...register('title', { required: 'Title is required' })}
//               className="w-full p-2 mb-2 border rounded"
//             />
//             {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
//             <textarea
//               placeholder="Description"
//               {...register('description', { required: 'Description is required' })}
//               className="w-full p-2 mb-2 border rounded"
//             />
//             {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
//             <select
//               {...register('type', { required: 'Type is required' })}
//               className="w-full p-2 mb-2 border rounded"
//             >
//               <option value="full-time">Full-Time</option>
//               <option value="internship">Internship</option>
//             </select>
//             {errors.type && <p className="text-red-500 text-sm">{errors.type.message}</p>}
//             <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
//               Post Job
//             </button>
//           </form>
//         )}
//         <JobList jobs={jobs} role={user.role} onJobUpdated={(job) => setJobs(jobs.map(j => j._id === job._id ? job : j))} onJobDeleted={(id) => setJobs(jobs.filter(j => j._id !== id))} />
//       </div>
//     </div>
//   );
// }

// export default JobPage;

import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import JobList from '../components/JobList.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getJobs, createJob, updateJob, deleteJob } from '../utils/api.js';

function JobPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [newJob, setNewJob] = useState({ title: '', description: '', type: 'full-time' });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await getJobs();
        setJobs(res.data);
      } catch (error) {
        console.error('Error fetching jobs:', error.response?.data || error.message);
      }
    };
    fetchJobs();
  }, []);

  const handleCreateJob = async () => {
    try {
      const res = await createJob(newJob);
      setJobs([...jobs, res.data]);
      setNewJob({ title: '', description: '', type: 'full-time' });
    } catch (error) {
      console.error('Error creating job:', error.response?.data || error.message);
      alert('Error creating job');
    }
  };

  const handleUpdateJob = async (id, data) => {
    try {
      const res = await updateJob(id, data); // Remove company from data, handled by backend
      setJobs(jobs.map(job => job._id === id ? res.data : job));
      console.log('Job updated successfully:', res.data);
    } catch (error) {
      console.error('Error updating job:', error.response?.data || error.message);
      alert('Error updating job. Check console for details.');
    }
  };

  const handleDeleteJob = async (id) => {
    try {
      await deleteJob(id); // Handle 204 No Content
      setJobs(jobs.filter(job => job._id !== id));
      console.log('Job deleted successfully:', id);
    } catch (error) {
      console.error('Error deleting job:', error.response?.data || error.message);
      alert('Error deleting job. Check console for details.');
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Jobs</h2>
        {user.role === 'company' && (
          <div className="mb-6 p-4 border rounded-lg">
            <h3 className="text-lg font-bold mb-2">Post a New Job</h3>
            <input
              type="text"
              placeholder="Job Title"
              className="w-full p-2 mb-2 border rounded"
              value={newJob.title}
              onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
            />
            <textarea
              placeholder="Description"
              className="w-full p-2 mb-2 border rounded"
              value={newJob.description}
              onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
            />
            <select
              className="w-full p-2 mb-2 border rounded"
              value={newJob.type}
              onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}
            >
              <option value="full-time">Full-Time</option>
              <option value="internship">Internship</option>
            </select>
            <button onClick={handleCreateJob} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Post Job
            </button>
          </div>
        )}
        <JobList
          jobs={jobs}
          role={user.role}
          onJobUpdated={handleUpdateJob}
          onJobDeleted={handleDeleteJob}
        />
      </div>
    </div>
  );
}

export default JobPage;