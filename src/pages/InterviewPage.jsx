import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import InterviewSchedule from '../components/InterviewSchedule.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getInterviews, createInterview } from '../utils/api.js';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

function InterviewPage() {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: { applicationId: '', date: '', time: '', format: 'in-person' },
  });

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const res = await getInterviews();
        setInterviews(res.data);
      } catch (error) {
        toast.error('Error fetching interviews. Please try again.');
      }
    };
    fetchInterviews();
  }, []);

  const handleCreateInterview = async (data) => {
    if (user.role !== 'company' && user.role !== 'admin') {
      toast.error('Only companies and admins can schedule interviews.');
      return;
    }
    const newInterview = { ...data, _id: Date.now().toString(), status: 'scheduled' };
    setInterviews([...interviews, newInterview]);

    try {
      const res = await createInterview(data);
      setInterviews(interviews.map(i => i._id === newInterview._id ? res.data : i));
      reset();
      toast.success('Interview scheduled successfully!');
    } catch (error) {
      setInterviews(interviews.filter(i => i._id !== newInterview._id)); // Rollback
      toast.error('Error scheduling interview. Please try again.');
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Interviews</h2>
        {(user.role === 'company' || user.role === 'admin') && (
          <form onSubmit={handleSubmit(handleCreateInterview)} className="mb-6 p-4 border rounded-lg">
            <h3 className="text-lg font-bold mb-2">Schedule an Interview</h3>
            <input
              type="text"
              placeholder="Application ID"
              {...register('applicationId', { required: 'Application ID is required' })}
              className="w-full p-2 mb-2 border rounded"
            />
            {errors.applicationId && <p className="text-red-500 text-sm">{errors.applicationId.message}</p>}
            <input
              type="date"
              {...register('date', { required: 'Date is required' })}
              className="w-full p-2 mb-2 border rounded"
            />
            {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
            <input
              type="time"
              {...register('time', { required: 'Time is required' })}
              className="w-full p-2 mb-2 border rounded"
            />
            {errors.time && <p className="text-red-500 text-sm">{errors.time.message}</p>}
            <select
              {...register('format', { required: 'Format is required' })}
              className="w-full p-2 mb-2 border rounded"
            >
              <option value="in-person">In-Person</option>
              <option value="virtual">Virtual</option>
            </select>
            {errors.format && <p className="text-red-500 text-sm">{errors.format.message}</p>}
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Schedule Interview
            </button>
          </form>
        )}
        <InterviewSchedule interviews={interviews} onInterviewUpdated={(int) => setInterviews(interviews.map(i => i._id === int._id ? int : i))} onInterviewDeleted={(id) => setInterviews(interviews.filter(i => i._id !== id))} />
      </div>
    </div>
  );
}

export default InterviewPage;