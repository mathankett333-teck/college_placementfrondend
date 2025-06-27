// import { useAuth } from '../context/AuthContext.jsx';
// import { updateJob, deleteJob } from '../utils/api.js';
// import { toast } from 'react-toastify';
// import ApplicationForm from './ApplicationForm.jsx';

// function JobList({ jobs, role, onJobUpdated, onJobDeleted }) {
//   const { user } = useAuth();

//   const handleUpdateJob = async (id, data) => {
//     if (user.role !== 'company') {
//       toast.error('Only companies can update jobs.');
//       return;
//     }
//     const originalJob = jobs.find(j => j._id === id);
//     const updatedJob = { ...originalJob, ...data, _id: id };
//     if (onJobUpdated) onJobUpdated(updatedJob);

//     try {
//       const res = await updateJob(id, data);
//       if (onJobUpdated) onJobUpdated(res.data);
//       toast.success('Job updated successfully!');
//     } catch (error) {
//       if (onJobUpdated) onJobUpdated(originalJob); // Rollback
//       toast.error('Error updating job. Please try again.');
//     }
//   };

//   const handleDeleteJob = async (id) => {
//     if (user.role !== 'company') {
//       toast.error('Only companies can delete jobs.');
//       return;
//     }
//     if (window.confirm('Are you sure you want to delete this job?')) {
//       const jobToDelete = jobs.find(j => j._id === id);
//       if (onJobDeleted) onJobDeleted(id);

//       try {
//         await deleteJob(id);
//         toast.success('Job deleted successfully!');
//       } catch (error) {
//         if (onJobDeleted) onJobDeleted(null); // Rollback by re-adding
//         if (onJobUpdated) onJobUpdated(jobToDelete);
//         toast.error('Error deleting job. Please try again.');
//       }
//     }
//   };

//   return (
//     <div className="space-y-4">
//       {jobs.map((job) => (
//         <div key={job._id} className="p-4 border rounded-lg">
//           <h3 className="text-lg font-bold">{job.title}</h3>
//           <p>{job.description}</p>
//           <p className="text-sm text-gray-500">Type: {job.type}</p>
//           {role === 'student' && <ApplicationForm jobId={job._id} />}
//           {role === 'company' &&  (
//           // {role === 'company' && user && user.role === 'company' && (
//             <div className="mt-2 space-x-2">
//               <button
//                 onClick={() => onJobUpdated(job._id, { title: job.title + ' (Updated)' })}
//                 className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => onJobDeleted(job._id)}
//                 className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
//               >
//                 Delete
//               </button>
//             </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default JobList;

import ApplicationForm from './ApplicationForm.jsx';

function JobList({ jobs, role, onJobUpdated, onJobDeleted }) {
  const handleEdit = (id, data) => {
    console.log('Editing job with ID:', id, 'Data:', data); // Debug log
    if (onJobUpdated) onJobUpdated(id, data); // Check if function exists
  };

  const handleDelete = (id) => {
    console.log('Deleting job with ID:', id); // Debug log
    if (onJobDeleted) onJobDeleted(id); // Check if function exists
  };

  return (
    <div className="space-y-4">
      {jobs.map((job) => (
        <div key={job._id} className="p-4 border rounded-lg">
          <h3 className="text-lg font-bold">{job.title}</h3>
          <p>{job.description}</p>
          <p className="text-sm text-gray-500">Type: {job.type}</p>
          {role === 'student' && <ApplicationForm jobId={job._id} />}
          {role === 'company' && (
            <div className="mt-2 space-x-2">
              <button
                onClick={() => handleEdit(job._id, { title: job.title + ' (Updated)' })}
                className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(job._id)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default JobList;