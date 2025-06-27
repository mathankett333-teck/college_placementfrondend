import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: {
      email: '',
      password: '',
      role: 'student',
      name: '',
      rollNumber: '',
      branch: '',
      contactEmail: '',
      contactNumber: '',
    },
  });
  const { register: authRegister } = useAuth();
  const navigate = useNavigate();
  const role = watch('role');

  const onSubmit = async (data) => {
    try {
      const userData = { email: data.email, password: data.password, role: data.role };
      if (data.role === 'student') {
        userData.name = data.name;
        userData.rollNumber = data.rollNumber;
        userData.branch = data.branch;
      } else if (data.role === 'company') {
        userData.name = data.name;
        userData.contactEmail = data.contactEmail;
        userData.contactNumber = data.contactNumber;
      } else if (data.role === 'admin') {
        userData.name = data.name;
        userData.contactNumber = data.contactNumber;
      }
      await authRegister(userData);
      navigate(`/${data.role}-dashboard`);
    } catch (error) {
      // Error handled in AuthContext
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            {...register('email', { required: 'Email is required', pattern: /^\S+@\S+$/i })}
            className="w-full p-2 mb-4 border rounded"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          <input
            type="password"
            name="password"
            placeholder="Password"
            {...register('password', { required: 'Password is required', minLength: 6 })}
            className="w-full p-2 mb-4 border rounded"
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
          <select
            name="role"
            {...register('role', { required: 'Role is required' })}
            className="w-full p-2 mb-4 border rounded"
          >
            <option value="student">Student</option>
            <option value="company">Company</option>
            <option value="admin">Admin</option>
          </select>
          {errors.role && <p className="text-red-500 text-sm">{errors.role.message}</p>}

          {(role === 'student' || role === 'company' || role === 'admin') && (
            <input
              type="text"
              name="name"
              placeholder={role === 'company' ? 'Company Name' : 'Name'}
              {...register('name', { required: 'Name is required' })}
              className="w-full p-2 mb-4 border rounded"
            />
          )}
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

          {role === 'student' && (
            <>
              <input
                type="text"
                name="rollNumber"
                placeholder="Roll Number"
                {...register('rollNumber', { required: 'Roll Number is required' })}
                className="w-full p-2 mb-4 border rounded"
              />
              {errors.rollNumber && <p className="text-red-500 text-sm">{errors.rollNumber.message}</p>}
              <input
                type="text"
                name="branch"
                placeholder="Branch"
                {...register('branch', { required: 'Branch is required' })}
                className="w-full p-2 mb-4 border rounded"
              />
              {errors.branch && <p className="text-red-500 text-sm">{errors.branch.message}</p>}
            </>
          )}

          {role === 'company' && (
            <>
              <input
                type="email"
                name="contactEmail"
                placeholder="Contact Email"
                {...register('contactEmail', { required: 'Contact Email is required', pattern: /^\S+@\S+$/i })}
                className="w-full p-2 mb-4 border rounded"
              />
              {errors.contactEmail && <p className="text-red-500 text-sm">{errors.contactEmail.message}</p>}
              <input
                type="text"
                name="contactNumber"
                placeholder="Contact Number"
                {...register('contactNumber', { required: 'Contact Number is required', pattern: /^[0-9]{10}$/ })}
                className="w-full p-2 mb-4 border rounded"
              />
              {errors.contactNumber && <p className="text-red-500 text-sm">{errors.contactNumber.message}</p>}
            </>
          )}

          {role === 'admin' && (
            <input
              type="text"
              name="contactNumber"
              placeholder="Contact Number"
              {...register('contactNumber', { required: 'Contact Number is required', pattern: /^[0-9]{10}$/ })}
              className="w-full p-2 mb-4 border rounded"
            />
          )}
          {errors.contactNumber && <p className="text-red-500 text-sm">{errors.contactNumber.message}</p>}

          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            Register
          </button>
        </form>
        <p className="mt-4 text-center">
          Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;