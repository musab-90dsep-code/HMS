import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define the shape of our user info
export interface UserInfo {
  id: number;
  username: string;
  role: 'PATIENT' | 'DOCTOR' | 'STAFF';
}

// Define the shape of our dashboard data (flexible based on role)
export interface DashboardData {
  // Patient specific
  my_appointments?: any[];
  medical_history?: any[];
  my_bills?: any[];
  
  // Doctor specific
  upcoming_appointments?: any[];
  total_patients_seen?: number;
  
  // Staff specific
  bed_status?: any[];
  pending_appointments?: any[];
}

// Define the shape of the context state
interface UserContextState {
  userInfo: UserInfo | null;
  dashboardData: DashboardData | null;
  loading: boolean;
  error: string | null;
  login: (token: string) => void;
  logout: () => void;
}

// Create the context with a default undefined value
const UserContext = createContext<UserContextState | undefined>(undefined);

// Base URL for the API, falling back to localhost if not set
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Function to fetch dashboard data
  const fetchDashboardData = async () => {
    const token = localStorage.getItem('access_token');
    
    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/init-dashboard/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          // Token expired or invalid
          logout();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error('Failed to fetch dashboard data');
      }

      const data = await response.json();
      setUserInfo(data.user_info);
      setDashboardData(data.dashboard_data);
    } catch (err: any) {
      console.error('Error fetching dashboard data:', err);
      setError(err.message || 'An unexpected error occurred');
      
      // For demonstration purposes in AI Studio preview, if the real backend isn't running,
      // we'll inject some mock data based on a stored mock role if it exists.
      // IN PRODUCTION: Remove this mock fallback block.
      const mockRole = localStorage.getItem('mock_role');
      if (mockRole) {
        console.log('Using mock data for preview purposes...');
        setUserInfo({ id: 1, username: 'demo_user', role: mockRole as any });
        if (mockRole === 'PATIENT') {
          setDashboardData({ my_appointments: [{ id: 1, date: '2026-04-01', doctor: 'Dr. Smith' }], medical_history: [], my_bills: [] });
        } else if (mockRole === 'DOCTOR') {
          setDashboardData({ upcoming_appointments: [{ id: 1, date: '2026-04-01', patient: 'John Doe' }], total_patients_seen: 150 });
        } else if (mockRole === 'STAFF') {
          setDashboardData({ bed_status: [{ id: 1, status: 'Occupied' }, { id: 2, status: 'Available' }], pending_appointments: [] });
        }
        setError(null); // Clear error since we used mock data
      }
    } finally {
      setLoading(false);
    }
  };

  // Fetch data exactly ONCE when the provider mounts
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Login function to save token and trigger data fetch
  const login = (token: string) => {
    localStorage.setItem('access_token', token);
    fetchDashboardData();
  };

  // Logout function to clear state and token
  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('mock_role'); // For demo purposes
    setUserInfo(null);
    setDashboardData(null);
  };

  return (
    <UserContext.Provider value={{ userInfo, dashboardData, loading, error, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook to use the UserContext
export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
