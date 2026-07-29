import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { ShieldAlert, CheckCircle, XCircle, Users, FileText, Activity } from 'lucide-react';

export default function AdminDashboard() {
  const [pending, setPending] = useState([]);
  const [stats, setStats] = useState({ totalResources: 0, pendingCount: 0, approvedCount: 0, totalUsers: 0 });

  const loadData = async () => {
    const [pendingRes, statsRes] = await Promise.all([
      api.get('/admin/pending'),
      api.get('/admin/stats')
    ]);
    setPending(pendingRes.data);
    setStats(statsRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    await api.patch(`/admin/resources/${id}/status`, { status });
    loadData();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center space-x-2 mb-6">
        <ShieldAlert className="w-8 h-8 text-indigo-600" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">RBAC Content Moderation Dashboard</h1>
          <p className="text-sm text-gray-500">Review and moderate user-submitted study materials</p>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="card bg-indigo-50/50 border-indigo-100">
          <p className="text-xs font-semibold text-indigo-600 uppercase">Total Resources</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalResources}</p>
        </div>
        <div className="card bg-amber-50/50 border-amber-100">
          <p className="text-xs font-semibold text-amber-600 uppercase">Pending Approval</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{stats.pendingCount}</p>
        </div>
        <div className="card bg-green-50/50 border-green-100">
          <p className="text-xs font-semibold text-green-600 uppercase">Approved Live</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{stats.approvedCount}</p>
        </div>
        <div className="card bg-purple-50/50 border-purple-100">
          <p className="text-xs font-semibold text-purple-600 uppercase">Registered Students</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalUsers}</p>
        </div>
      </div>

      {/* Moderation Queue */}
      <h2 className="text-lg font-bold text-gray-900 mb-4">Pending Moderation Queue ({pending.length})</h2>
      <div className="space-y-4">
        {pending.length === 0 ? (
          <div className="card text-center py-8 text-gray-500">
            All caught up! No pending resources await moderation.
          </div>
        ) : (
          pending.map((res) => (
            <div key={res._id} className="card flex justify-between items-center">
              <div>
                <span className="text-xs bg-amber-100 text-amber-800 font-medium px-2 py-0.5 rounded">
                  {res.category} • Semester {res.semester}
                </span>
                <h3 className="font-bold text-gray-900 text-lg mt-1">{res.title}</h3>
                <p className="text-sm text-gray-600 mt-0.5">{res.description}</p>
                <p className="text-xs text-gray-400 mt-2">
                  Submitted by: {res.author?.name} ({res.author?.email}) • Link: <a href={res.resourceLink} target="_blank" rel="noreferrer" className="text-indigo-600 underline">View Material</a>
                </p>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => handleStatusUpdate(res._id, 'approved')}
                  className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Approve</span>
                </button>
                <button
                  onClick={() => handleStatusUpdate(res._id, 'rejected')}
                  className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Reject</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
