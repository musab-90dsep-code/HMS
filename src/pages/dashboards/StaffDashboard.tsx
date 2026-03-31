import React from 'react';
import { useUser } from '../../context/UserContext';
import { Bed, CalendarClock, LogOut, Users, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StaffDashboard: React.FC = () => {
  const { userInfo, dashboardData, loading, error, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading staff dashboard...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">Error: {error}</div>;
  }

  if (!userInfo || !dashboardData) {
    return <div className="p-8 text-center text-gray-500">No data available.</div>;
  }

  // Calculate bed stats
  const totalBeds = dashboardData.bed_status?.length || 0;
  const occupiedBeds = dashboardData.bed_status?.filter((bed: any) => bed.status === 'Occupied').length || 0;
  const availableBeds = totalBeds - occupiedBeds;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold text-lg">
              {userInfo.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Staff Portal</h1>
              <p className="text-sm text-gray-500">Welcome, {userInfo.username}</p>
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
        
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Beds</p>
              <p className="text-2xl font-bold text-gray-900">{totalBeds}</p>
            </div>
            <div className="p-3 rounded-full bg-blue-50 text-blue-600">
              <Bed className="h-6 w-6" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Available Beds</p>
              <p className="text-2xl font-bold text-emerald-600">{availableBeds}</p>
            </div>
            <div className="p-3 rounded-full bg-emerald-50 text-emerald-600">
              <Activity className="h-6 w-6" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Occupied Beds</p>
              <p className="text-2xl font-bold text-orange-600">{occupiedBeds}</p>
            </div>
            <div className="p-3 rounded-full bg-orange-50 text-orange-600">
              <Users className="h-6 w-6" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Pending Appts</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardData.pending_appointments?.length || 0}</p>
            </div>
            <div className="p-3 rounded-full bg-purple-50 text-purple-600">
              <CalendarClock className="h-6 w-6" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bed Status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <Bed className="h-5 w-5 mr-2 text-blue-500" />
                Ward Bed Status
              </h2>
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">Manage</button>
            </div>
            <div className="p-6">
              {dashboardData.bed_status && dashboardData.bed_status.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {dashboardData.bed_status.map((bed: any, idx: number) => (
                    <div 
                      key={idx} 
                      className={`p-4 rounded-lg border flex flex-col items-center justify-center text-center ${
                        bed.status === 'Available' 
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                          : 'bg-orange-50 border-orange-200 text-orange-800'
                      }`}
                    >
                      <Bed className={`h-8 w-8 mb-2 ${bed.status === 'Available' ? 'text-emerald-500' : 'text-orange-500'}`} />
                      <span className="font-bold text-lg">Bed {bed.id}</span>
                      <span className="text-xs font-medium uppercase mt-1">{bed.status}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No bed data available.</p>
                </div>
              )}
            </div>
          </div>

          {/* Pending Appointments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <CalendarClock className="h-5 w-5 mr-2 text-purple-500" />
                Pending Appointments
              </h2>
            </div>
            <div className="p-0">
              {dashboardData.pending_appointments && dashboardData.pending_appointments.length > 0 ? (
                <ul className="divide-y divide-gray-200">
                  {dashboardData.pending_appointments.map((apt: any, idx: number) => (
                    <li key={idx} className="p-4 hover:bg-gray-50 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{apt.patientName || 'Unknown Patient'}</p>
                        <p className="text-sm text-gray-500">Requested: {apt.requestedDate || 'TBD'}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 rounded text-sm font-medium">
                          Approve
                        </button>
                        <button className="px-3 py-1 bg-red-100 text-red-700 hover:bg-red-200 rounded text-sm font-medium">
                          Decline
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <CalendarClock className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                  <p>No pending appointments to approve.</p>
                </div>
              )}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default StaffDashboard;
