import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../hooks/useAuth';

const schema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  addressLine1: z.string().min(1, 'Address Line 1 is required'),
  addressLine2: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  country: z.string().min(1, 'Country is required'),
  driversLicenseNumber: z.string().min(1, 'Driver license is required'),
});

const SignUp = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await axiosClient.post('/auth/register', data);
      login(response.data.token);
      toast.success('Registration successful!');
      navigate('/');
    } catch (error) {
      if (error.response?.status === 409) {
        toast.error('Email is already in use');
      } else {
        toast.error('An error occurred during registration');
      }
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, name, type = "text" }) => (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>{label}</label>
      <input 
        type={type} 
        {...register(name)} 
        style={{ width: '100%', padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid var(--color-border)', backgroundColor: 'rgba(255,255,255,0.05)', color: 'white' }}
      />
      {errors[name] && <p style={{ color: 'var(--color-danger)', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors[name]?.message}</p>}
    </div>
  );

  return (
    <div style={{ maxWidth: '600px', margin: '4rem auto' }} className="card glass">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.5rem' }}>Sign Up</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <InputField label="First Name" name="firstName" />
          <InputField label="Last Name" name="lastName" />
        </div>
        
        <InputField label="Email" name="email" type="email" />
        <InputField label="Password" name="password" type="password" />
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <InputField label="Phone Number" name="phoneNumber" />
          <InputField label="Date of Birth" name="dateOfBirth" type="date" />
        </div>

        <InputField label="Address Line 1" name="addressLine1" />
        <InputField label="Address Line 2 (Optional)" name="addressLine2" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <InputField label="City" name="city" />
          <InputField label="Country" name="country" />
        </div>

        <InputField label="Driver's License Number" name="driversLicenseNumber" />

        <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
          {loading ? 'Registering...' : 'Create Account'}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem' }}>
        Already have an account? <Link to="/signin">Sign In</Link>
      </p>
    </div>
  );
};

export default SignUp;
