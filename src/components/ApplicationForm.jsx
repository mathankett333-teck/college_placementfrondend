import { useForm } from 'react-hook-form';
import { createApplication } from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { toast } from 'react-toastify';

function ApplicationForm({ jobId, onApplicationCreated }) {
  const { user } = useAuth();
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: { jobId, coverLetter: '' },
  });

  const onSubmit = async (data) => {
    if (user.role !== 'student') {
      toast.error('Only students can submit applications.');
      return;
    }
    const newApplication = { ...data, _id: Date.now().toString(), status: 'pending', submittedAt: new Date().toISOString() };
    if (onApplicationCreated) onApplicationCreated(newApplication);

    try {
      const res = await createApplication(data);
      if (onApplicationCreated) onApplicationCreated(res.data);
      toast.success('Application submitted successfully!');
      reset();
    } catch (error) {
      if (onApplicationCreated) onApplicationCreated(null); // Rollback
      toast.error('Error submitting application. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} class="p-4 border rounded-lg">
      <h3 class="text-lg font-bold mb-2">Apply for Job</h3>
      <input
        type="text"
        placeholder="Job ID"
        {...register('jobId', { required: 'Job ID is required' })}
        class="w-full p-2 mb-2 border rounded"
      />
      {errors.jobId && <p class="text-red-500 text-sm">{errors.jobId.message}</p>}
      <textarea
        placeholder="Cover Letter"
        {...register('coverLetter', { required: 'Cover Letter is required' })}
        class="w-full p-2 mb-2 border rounded"
      />
      {errors.coverLetter && <p class="text-red-500 text-sm">{errors.coverLetter.message}</p>}
      <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Submit Application
      </button>
    </form>
  );
}

export default ApplicationForm;