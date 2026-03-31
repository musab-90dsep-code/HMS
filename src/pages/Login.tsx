import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Activity, User, Stethoscope, Users } from 'lucide-react';

const Login: React.FC = () => {
  const [role, setRole] = useState<'PATIENT' | 'DOCTOR' | 'STAFF'>('PATIENT');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useUser();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, you would make a POST request to your Django backend here
    // e.g., fetch(`${import.meta.env.VITE_API_BASE_URL}/api/token/`, { ... })
    
    // For this demo, we'll simulate a successful login by generating a dummy token
    const dummyToken = `dummy_token_for_${role.toLowerCase()}_${Date.now()}`;
    
    // We'll also store the role in localStorage just for the preview environment
    // so the UserContext can mock the dashboard data if the backend is unavailable.
    // IN PRODUCTION: Remove this line.
    localStorage.setItem('mock_role', role);
    
    // Call the context login function which saves the token and triggers the fetch
    login(dummyToken);
    
    // Redirect to the appropriate dashboard based on role
    if (role === 'PATIENT') navigate('/patient-dashboard');
    if (role === 'DOCTOR') navigate('/doctor-dashboard');
    if (role === 'STAFF') navigate('/staff-dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg border border-gray-200">
        <div>
          <div className="flex justify-center">
            <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            HMS Portal Login
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to access your dashboard
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div className="mb-4">
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                Select Role (Demo)
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('PATIENT')}
                  className={`flex flex-col items-center p-3 border rounded-md ${role === 'PATIENT' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                >
                  <User className="h-5 w-5 mb-1" />
                  <span className="text-xs font-medium">Patient</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('DOCTOR')}
                  className={`flex flex-col items-center p-3 border rounded-md ${role === 'DOCTOR' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                >
                  <Stethoscope className="h-5 w-5 mb-1" />
                  <span className="text-xs font-medium">Doctor</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('STAFF')}
                  className={`flex flex-col items-center p-3 border rounded-md ${role === 'STAFF' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                >
                  <Users className="h-5 w-5 mb-1" />
                  <span className="text-xs font-medium">Staff</span>
                </button>
              </div>
            </div>
            
            <div className="mb-4">
              <label htmlFor="username" className="sr-only">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Sign in as {role}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
