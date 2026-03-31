import React from 'react';
import { useUser } from '../../context/UserContext';
import { Calendar, Clock, FileText, CreditCard, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PatientDashboard: React.FC = () => {
  const { userInfo, dashboardData, loading, error, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading patient dashboard...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">Error: {error}</div>;
  }

  if (!userInfo || !dashboardData) {
    return <div className="p-8 text-center text-gray-500">No data available.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-lg">
              {userInfo.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Patient Portal</h1>
              <p className="text-sm text-gray-500">Welcome back, {userInfo.username}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors px-3 py-2 rounded-md hover:bg-red-50"
          >
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Appointments Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden md:col-span-2">
            <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-blue-500" />
                My Appointments
              </h2>
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">Book New</button>
            </div>
            <div className="p-6">
              {dashboardData.my_appointments && dashboardData.my_appointments.length > 0 ? (
                <ul className="divide-y divide-gray-200">
                  {dashboardData.my_appointments.map((apt: any, idx: number) => (
                    <li key={idx} className="py-4 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="h-12 w-12 rounded-lg bg-blue-50 flex flex-col items-center justify-center text-blue-700 mr-4">
                          <span className="text-xs font-semibold uppercase">{new Date(apt.date).toLocaleString('default', { month: 'short' })}</span>
                          <span className="text-lg font-bold leading-none">{new Date(apt.date).getDate()}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{apt.doctor}</p>
                          <p className="text-sm text-gray-500 flex items-center mt-1">
                            <Clock className="h-3 w-3 mr-1" /> {new Date(apt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Confirmed
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                  <p>No upcoming appointments.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Cards */}
          <div className="space-y-6">
            {/* Medical History */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-indigo-500" />
                  Medical History
                </h2>
              </div>
              <div className="p-6">
                {dashboardData.medical_history && dashboardData.medical_history.length > 0 ? (
                  <ul className="space-y-3">
                    {dashboardData.medical_history.map((record: any, idx: number) => (
                      <li key={idx} className="text-sm text-gray-700 border-l-2 border-indigo-200 pl-3 py-1">
                        {record.title || 'Record item'}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500 text-center py-4">No recent medical records.</p>
                )}
                <button className="mt-4 w-full text-sm text-indigo-600 font-medium hover:text-indigo-800">
                  View Full History &rarr;
                </button>
              </div>
            </div>

            {/* Bills */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                  <CreditCard className="h-5 w-5 mr-2 text-emerald-500" />
                  My Bills
                </h2>
              </div>
              <div className="p-6">
                {dashboardData.my_bills && dashboardData.my_bills.length > 0 ? (
                  <ul className="space-y-3">
                    {dashboardData.my_bills.map((bill: any, idx: number) => (
                      <li key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-600">{bill.description || 'Consultation'}</span>
                        <span className="font-medium text-gray-900">${bill.amount || '0.00'}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500 text-center py-4">No pending bills.</p>
                )}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;
