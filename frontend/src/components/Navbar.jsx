import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, Shield, LogOut, PlusCircle } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-indigo-600 font-bold text-xl">
          <BookOpen className="w-6 h-6" />
          <span>CampusHub</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-gray-600 hover:text-indigo-600 font-medium">Browse Resources</Link>
          {user ? (
            <>
              <Link to="/create" className="flex items-center space-x-1 text-sm bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg hover:bg-indigo-100 font-medium">
                <PlusCircle className="w-4 h-4" />
                <span>Share Notes</span>
              </Link>
              {['admin', 'moderator'].includes(user.role) && (
                <Link to="/admin" className="flex items-center space-x-1 text-sm bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg font-medium">
                  <Shield className="w-4 h-4" />
                  <span>Admin ({user.role})</span>
                </Link>
              )}
              <button onClick={logout} className="flex items-center space-x-1 text-gray-500 hover:text-red-600 text-sm">
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-primary text-sm">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
