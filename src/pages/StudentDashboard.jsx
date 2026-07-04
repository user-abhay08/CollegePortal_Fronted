import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import dashboardService from '../services/dashboardService';
import announcementService from '../services/announcementService';
import Card from '../components/Card';
import { BookOpen, Calendar, Bell, ArrowRight, User } from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [counts, setCounts] = useState({ totalNotes: 0, totalAssignments: 0, totalAnnouncements: 0 });
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const countsData = await dashboardService.getDashboardCounts();
        setCounts(countsData);
        
        const announcementsData = await announcementService.getAllAnnouncements();
        setAnnouncements(announcementsData.slice(0, 3)); // show top 3
      } catch (error) {
        console.error('Error loading student dashboard data:', error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in text-left">
      {/* Welcome Header */}
      <div className="glass rounded-3xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-white m-0 tracking-tight">
            Hello, <span className="gradient-text">{user.name}</span>!
          </h1>
          <p className="text-slate-400 mt-2 text-sm font-medium">
            Welcome to your student workspace. Here is what is happening today in your department.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-xl bg-slate-800/80 px-3 py-1.5 text-xs font-bold text-slate-300 border border-slate-700">
            {user.branch || 'General'}
          </span>
          <span className="rounded-xl bg-slate-800/80 px-3 py-1.5 text-xs font-bold text-slate-300 border border-slate-700">
            Semester {user.semester || 'N/A'}
          </span>
          <span className="rounded-xl bg-slate-800/80 px-3 py-1.5 text-xs font-bold text-slate-300 border border-slate-700">
            Year {user.year || 'N/A'}
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-8">
        <Link to="/notes" className="block">
          <Card className="flex items-center justify-between group">
            <div>
              <p className="text-sm font-bold text-slate-400">Total Notes</p>
              <h2 className="text-4xl font-extrabold text-white mt-2 leading-none">{counts.totalNotes}</h2>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-400 mt-4 group-hover:text-indigo-300">
                Browse notes <ArrowRight size={12} />
              </span>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-650 group-hover:text-white transition-all border border-indigo-500/20">
              <BookOpen size={24} />
            </div>
          </Card>
        </Link>

        <Link to="/assignments" className="block">
          <Card className="flex items-center justify-between group">
            <div>
              <p className="text-sm font-bold text-slate-400">Assignments Due</p>
              <h2 className="text-4xl font-extrabold text-white mt-2 leading-none">{counts.totalAssignments}</h2>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-400 mt-4 group-hover:text-indigo-300">
                View submissions <ArrowRight size={12} />
              </span>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 group-hover:bg-amber-650 group-hover:text-white transition-all border border-amber-500/20">
              <Calendar size={24} />
            </div>
          </Card>
        </Link>

        <Link to="/announcements" className="block">
          <Card className="flex items-center justify-between group">
            <div>
              <p className="text-sm font-bold text-slate-400">Announcements</p>
              <h2 className="text-4xl font-extrabold text-white mt-2 leading-none">{counts.totalAnnouncements}</h2>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-400 mt-4 group-hover:text-indigo-300">
                Open notices <ArrowRight size={12} />
              </span>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-650 group-hover:text-white transition-all border border-purple-500/20">
              <Bell size={24} />
            </div>
          </Card>
        </Link>
      </div>

      {/* Main content split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Recent Announcements feed preview */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-white mb-2">Recent Announcements</h2>
          {announcements.length > 0 ? (
            <div className="space-y-4">
              {announcements.map((ann) => (
                <div key={ann.id} className="glass-card rounded-2xl p-6 border border-slate-800">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-bold text-white text-base">{ann.title}</h3>
                    <span className="text-[10px] font-bold text-slate-500">
                      {new Date(ann.created_at || ann.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-350 mt-2 line-clamp-2">{ann.content}</p>
                  <div className="flex items-center gap-2 mt-4 text-xs font-bold text-slate-400">
                    <User size={12} /> Posted by {ann.author?.name || 'Faculty'}
                  </div>
                </div>
              ))}
              <Link to="/announcements" className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-400 hover:text-indigo-300 mt-2">
                View all announcements <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-8 text-center text-slate-500 border border-slate-800">
              No recent announcements posted.
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Quick Links</h2>
          <Card className="space-y-4">
            <Link
              to="/profile"
              className="flex items-center justify-between rounded-xl bg-slate-900/50 p-4 border border-slate-800 hover:border-indigo-500/35 transition-all group"
            >
              <div>
                <p className="text-sm font-bold text-white group-hover:text-indigo-400">Edit Profile</p>
                <p className="text-xs text-slate-500 mt-0.5">Manage email, branch, and bio</p>
              </div>
              <ArrowRight size={16} className="text-slate-500 group-hover:text-indigo-400 transition-all" />
            </Link>

            <Link
              to="/notes"
              className="flex items-center justify-between rounded-xl bg-slate-900/50 p-4 border border-slate-800 hover:border-indigo-500/35 transition-all group"
            >
              <div>
                <p className="text-sm font-bold text-white group-hover:text-indigo-400">Study Materials</p>
                <p className="text-xs text-slate-500 mt-0.5">Find notes for your subjects</p>
              </div>
              <ArrowRight size={16} className="text-slate-500 group-hover:text-indigo-400 transition-all" />
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
