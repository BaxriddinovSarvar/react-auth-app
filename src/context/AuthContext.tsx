import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// Ma'lumotlar turlari (Types)
type Role = 'admin' | 'user';

interface User {
  email: string;
  role: Role;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true); // Dastlabki yuklanish
  const [error, setError] = useState<string | null>(null);

  // Dastur ishga tushganda localStorage'ni tekshirish (Bonus talab)
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  // Login funksiyasi (Simulyatsiya)
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        // Xato va muvaffaqiyat holatlarini tekshirish (Bonus talab)
        if (password === '123456') {
          const role: Role = email.includes('admin') ? 'admin' : 'user'; // Rolni belgilash
          const loggedUser = { email, role };
          
          setUser(loggedUser);
          localStorage.setItem('user', JSON.stringify(loggedUser));
          resolve();
        } else {
          setError('Noto‘g‘ri email yoki parol kiritildi!');
          reject();
        }
        setIsLoading(false);
      }, 1000); // 1 soniya API so'rovini kutish simulyatsiyasi
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, error, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Context'dan qulay foydalanish uchun maxsus hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth faqat AuthProvider ichida ishlatilishi kerak');
  }
  return context;
};