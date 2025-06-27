import { useAuth } from '../context/AuthContext.jsx';
import { updateInterview, deleteInterview } from '../utils/api.js';
import { toast } from 'react-toastify';

function InterviewSchedule({ interviews, onInterviewUpdated, onInterviewDeleted }) {
  const { user } = useAuth();

  const handleUpdateInterview = async (id, data) => {
    if (user.role !== 'company' && user.role !== 'admin') {
      toast.error('Only companies and admins can update interviews.');
      return;
    }
    const originalInterview = interviews.find(i => i._id === id);
    const updatedInterview = { ...originalInterview, ...data, _id: id };
    if (onInterviewUpdated) onInterviewUpdated(updatedInterview);

    try {
      const res = await updateInterview(id, data);
      if (onInterviewUpdated) onInterviewUpdated(res.data);
      toast.success('Interview updated successfully!');
    } catch (error) {
      if (onInterviewUpdated) onInterviewUpdated(originalInterview); // Rollback
      toast.error('Error updating interview. Please try again.');
    }
  };

  const handleDeleteInterview = async (id) => {
    if (user.role !== 'company' && user.role !== 'admin') {
      toast.error('Only companies and admins can cancel interviews.');
      return;
    }
    if (window.confirm('Are you sure you want to cancel this interview?')) {
      const interviewToDelete = interviews.find(i => i._id === id);
      if (onInterviewDeleted) onInterviewDeleted(id);

      try {
        await deleteInterview(id);
        toast.success('Interview cancelled successfully!');
      } catch (error) {
        if (onInterviewDeleted) onInterviewDeleted(null); // Rollback by re-adding
        if (onInterviewUpdated) onInterviewUpdated(interviewToDelete);
        toast.error('Error cancelling interview. Please try again.');
      }
    }
  };

  return (
    <div className="space-y-4">
      {interviews.map((interview) => (
        <div key={interview._id} className="p-4 border rounded-lg">
          <h3 className="text-lg font-bold">Interview on {new Date(interview.date).toLocaleDateString()}</h3>
          <p>Time: {interview.time}</p>
          <p>Format: {interview.format}</p>
          <p>Status: {interview.status}</p>
          {interview.feedback && <p>Feedback: {interview.feedback}</p>}
          {(interview.status !== 'completed' && interview.status !== 'cancelled') && user && (user.role === 'company' || user.role === 'admin') && (
            <div className="mt-2 space-x-2">
              <button
                onClick={() => handleUpdateInterview(interview._id, { status: 'completed', feedback: 'Good performance' })}
                className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
              >
                Update
              </button>
              <button
                onClick={() => handleDeleteInterview(interview._id)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default InterviewSchedule;