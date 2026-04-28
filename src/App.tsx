import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Ommaviy route'lar */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Himoyalangan route'lar */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* Faqat adminlar uchun himoyalangan route (Bonus) */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={<h2 style={{padding: '20px'}}>Faqat Adminlar uchun maxfiy sahifa</h2>} />
          </Route>

          {/* Topilmagan sahifa */}
          <Route path="*" element={<h2>404 - Sahifa topilmadi</h2>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;