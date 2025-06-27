import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getAcademicRecords, updateAcademicRecord, deleteAcademicRecord } from '../utils/api.js';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

function AcademicRecordPage() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: { gpa: '', transcript: '', achievements: '' },
  });

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const res = await getAcademicRecords();
        setRecords(res.data);
      } catch (error) {
        toast.error('Error fetching academic records. Please try again.');
      }
    };
    fetchRecords();
  }, []);

  const handleUpdateRecord = async (data) => {
    if (user.role !== 'student') {
      toast.error('Only students can update academic records.');
      return;
    }
    const newRecord = { ...data, _id: records.length ? records[0]._id : Date.now().toString(), achievements: data.achievements.split(',').map(a => a.trim()) };
    setRecords([newRecord]);

    try {
      const res = await updateAcademicRecord({ ...data, achievements: newRecord.achievements });
      setRecords([res.data]);
      reset();
      toast.success('Academic record updated successfully!');
    } catch (error) {
      setRecords(records); // Rollback to original state
      toast.error('Error updating academic record. Please try again.');
    }
  };

  const handleDeleteRecord = async (id) => {
    if (user.role !== 'admin') {
      toast.error('Only admins can delete academic records.');
      return;
    }
    if (window.confirm('Are you sure you want to delete this academic record?')) {
      const recordToDelete = records.find(record => record._id === id);
      setRecords(records.filter(record => record._id !== id));

      try {
        await deleteAcademicRecord(id);
        toast.success('Academic record deleted successfully!');
      } catch (error) {
        setRecords([...records, recordToDelete]); // Rollback
        toast.error('Error deleting academic record. Please try again.');
      }
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Academic Records</h2>
        {user.role === 'student' && (
          <form onSubmit={handleSubmit(handleUpdateRecord)} className="mb-6 p-4 border rounded-lg">
            <h3 className="text-lg font-bold mb-2">Update Academic Record</h3>
            <input
              type="number"
              placeholder="GPA"
              {...register('gpa', { required: 'GPA is required', min: 0, max: 10 })}
              className="w-full p-2 mb-2 border rounded"
            />
            {errors.gpa && <p className="text-red-500 text-sm">{errors.gpa.message}</p>}
            <textarea
              placeholder="Transcript"
              {...register('transcript', { required: 'Transcript is required' })}
              className="w-full p-2 mb-2 border rounded"
            />
            {errors.transcript && <p className="text-red-500 text-sm">{errors.transcript.message}</p>}
            <input
              type="text"
              placeholder="Achievements (comma-separated)"
              {...register('achievements', { required: 'Achievements are required' })}
              className="w-full p-2 mb-2 border rounded"
            />
            {errors.achievements && <p className="text-red-500 text-sm">{errors.achievements.message}</p>}
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Update Record
            </button>
          </form>
        )}
        <div className="space-y-4">
          {records.map((record) => (
            <div key={record._id} className="p-4 border rounded-lg">
              <h3 className="text-lg font-bold">Academic Record</h3>
              <p>GPA: {record.gpa}</p>
              <p>Transcript: {record.transcript}</p>
              {record.achievements.length > 0 && (
                <p>Achievements: {record.achievements.join(', ')}</p>
              )}
              {user.role === 'admin' && (
                <button
                  onClick={() => handleDeleteRecord(record._id)}
                  className="mt-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AcademicRecordPage;