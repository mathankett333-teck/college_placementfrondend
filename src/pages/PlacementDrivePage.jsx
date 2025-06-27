import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import PlacementDriveList from '../components/PlacementDriveList.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getPlacementDrives, createPlacementDrive } from '../utils/api.js';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

function PlacementDrivePage() {
  const { user } = useAuth();
  const [drives, setDrives] = useState([]);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: { name: '', date: '' },
  });

  useEffect(() => {
    const fetchDrives = async () => {
      try {
        const res = await getPlacementDrives();
        setDrives(res.data);
      } catch (error) {
        toast.error('Error fetching placement drives. Please try again.');
      }
    };
    fetchDrives();
  }, []);

  const handleCreateDrive = async (data) => {
    if (user.role !== 'admin') {
      toast.error('Only admins can create placement drives.');
      return;
    }
    const newDrive = { ...data, _id: Date.now().toString(), status: 'upcoming' };
    setDrives([...drives, newDrive]);

    try {
      const res = await createPlacementDrive(data);
      setDrives(drives.map(d => d._id === newDrive._id ? res.data : d));
      reset();
      toast.success('Placement drive created successfully!');
    } catch (error) {
      setDrives(drives.filter(d => d._id !== newDrive._id)); // Rollback
      toast.error('Error creating placement drive. Please try again.');
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Placement Drives</h2>
        {user.role === 'admin' && (
          <form onSubmit={handleSubmit(handleCreateDrive)} className="mb-6 p-4 border rounded-lg">
            <h3 className="text-lg font-bold mb-2">Create Placement Drive</h3>
            <input
              type="text"
              placeholder="Drive Name"
              {...register('name', { required: 'Name is required' })}
              className="w-full p-2 mb-2 border rounded"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            <input
              type="date"
              {...register('date', { required: 'Date is required' })}
              className="w-full p-2 mb-2 border rounded"
            />
            {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Create Drive
            </button>
          </form>
        )}
        <PlacementDriveList drives={drives} onDriveUpdated={(drive) => setDrives(drives.map(d => d._id === drive._id ? drive : d))} onDriveDeleted={(id) => setDrives(drives.filter(d => d._id !== id))} />
      </div>
    </div>
  );
}

export default PlacementDrivePage;