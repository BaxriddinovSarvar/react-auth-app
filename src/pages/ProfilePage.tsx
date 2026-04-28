import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div style={{ padding: '20px' }}>
      <h2>Profil sahifasi</h2>
      <p>Bu sahifa faqat tizimga kirgan foydalanuvchilar uchun ochiq.</p>
      
      <div style={{ border: '1px solid #ccc', padding: '15px', marginTop: '15px' }}>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Status:</strong> Faol</p>
        <p><strong>Rol:</strong> {user?.role.toUpperCase()}</p>
      </div>
    </div>
  );
};

export default ProfilePage;