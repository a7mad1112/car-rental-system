import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../hooks/useAuth';

const ProfileSettings = () => {
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axiosClient.get('/auth/profile');
      setProfileData(response.data);
      reset(response.data); // Pre-fill the form with existing data
    } catch (error) {
      toast.error('Failed to load profile details');
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await axiosClient.put('/auth/profile', data);
      toast.success('Profile updated successfully!');
      setProfileData(data);
      setIsEditing(false); // Turn off edit mode after save
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, name, type = "text" }) => (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>{label}</label>
      {isEditing ? (
        <input 
          type={type} 
          {...register(name)} 
          style={{ width: '100%', padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid var(--color-primary)', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}
        />
      ) : (
        <div style={{ padding: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          {profileData?.[name] || '-'}
        </div>
      )}
    </div>
  );

  return (
    <div className="card glass" style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Profile Details</h2>
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
            ✎ Edit Profile
          </button>
        )}
      </div>
      
      {!profileData ? (
        <p>Loading profile...</p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <InputField label="First Name" name="firstName" />
            <InputField label="Last Name" name="lastName" />
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Email</label>
            <div style={{ padding: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--color-text-muted)' }}>
              {profileData.email} (Cannot be changed)
            </div>
          </div>
          
          <InputField label="Phone Number" name="phoneNumber" />
          <InputField label="Address Line 1" name="addressLine1" />
          <InputField label="Address Line 2" name="addressLine2" />
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <InputField label="City" name="city" />
            <InputField label="Country" name="country" />
          </div>

          {isEditing && (
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button type="button" onClick={() => { setIsEditing(false); reset(profileData); }} className="btn btn-outline" style={{ flex: 1 }}>
                Cancel
              </button>
              <button type="submit" disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  );
};

export default ProfileSettings;
