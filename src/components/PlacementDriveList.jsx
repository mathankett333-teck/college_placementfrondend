import { useAuth } from '../context/AuthContext.jsx';
import { updatePlacementDrive, deletePlacementDrive } from '../utils/api.js';
import { toast } from 'react-toastify';

function PlacementDriveList({ drives, onDriveUpdated, onDriveDeleted }) {
  const { user } = useAuth();

  const handleUpdateDrive = async (id, data) => {
    if (user.role !== 'admin') {
      toast.error('Only admins can update placement drives.');
      return;
    }
    const originalDrive = drives.find(d => d._id === id);
    const updatedDrive = { ...originalDrive, ...data, _id: id };
    if (onDriveUpdated) onDriveUpdated(updatedDrive);

    try {
      const res = await updatePlacementDrive(id, data);
      if (onDriveUpdated) onDriveUpdated(res.data);
      toast.success('Placement drive updated successfully!');
    } catch (error) {
      if (onDriveUpdated) onDriveUpdated(originalDrive); // Rollback
      toast.error('Error updating placement drive. Please try again.');
    }
  };

  const handleDeleteDrive = async (id) => {
    if (user.role !== 'admin') {
      toast.error('Only admins can delete placement drives.');
      return;
    }
    if (window.confirm('Are you sure you want to delete this placement drive?')) {
      const driveToDelete = drives.find(d => d._id === id);
      if (onDriveDeleted) onDriveDeleted(id);

      try {
        await deletePlacementDrive(id);
        toast.success('Placement drive deleted successfully!');
      } catch (error) {
        if (onDriveDeleted) onDriveDeleted(null); // Rollback by re-adding
        if (onDriveUpdated) onDriveUpdated(driveToDelete);
        toast.error('Error deleting placement drive. Please try again.');
      }
    }
  };

  return (
    <div className="space-y-4">
      {drives.map((drive) => (
        <div key={drive._id} className="p-4 border rounded-lg">
          <h3 className="text-lg font-bold">{drive.name}</h3>
          <p>Date: {new Date(drive.date).toLocaleDateString()}</p>
          <p>Status: {drive.status}</p>
          <p>Participants: {drive.participants.length}</p>
          <p>Companies: {drive.companies.length}</p>
          {user && user.role === 'admin' && (
            <div className="mt-2 space-x-2">
              <button
                onClick={() => handleUpdateDrive(drive._id, { status: drive.status === 'upcoming' ? 'ongoing' : 'completed' })}
                className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
              >
                Update Status
              </button>
              <button
                onClick={() => handleDeleteDrive(drive._id)}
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

export default PlacementDriveList;