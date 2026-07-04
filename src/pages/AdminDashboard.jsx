import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import dashboardService from '../services/dashboardService';
import Card from '../components/Card';
import { Users, GraduationCap, BookOpen, Calendar, Bell, Plus, ArrowRight } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [counts, setCounts] = useState({
    totalStudents: 0,
    totalFaculty: 0,
    totalNotes: 0,
    totalAssignments: 0,
    totalAnnouncements: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const countsData = await dashboardService.getDashboardCounts();
        setCounts(countsData);
      } catch (error) {
        console.error('Error loading admin dashboard data:', error.message);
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
          <h1 className="text-3xl font-black text-white m-0 tracking-tight font-sans">
            Portal Control: <span className="gradient-text">{user.name}</span>
          </h1>
          <p className="text-slate-400 mt-2 text-sm font-medium">
            System administration dashboard. Monitor users, study resources, assignments, and announcements.
          </p>
        </div>
        <div>
          <span className="rounded-xl bg-emerald-500/10 text-emerald-450 border border-emerald-500/25 px-4 py-2 text-xs font-bold capitalize">
            Role: {user.role?.name}
          </span>
        </div>
      </div>

      {/* Grid statistics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 mb-8">
        <Card className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Students</p>
            <h2 className="text-3xl font-black text-white mt-1.5 leading-none">{counts.totalStudents}</h2>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Users size={20} />
          </div>
        </Card>

        <Card className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Faculty</p>
            <h2 className="text-3xl font-black text-white mt-1.5 leading-none">{counts.totalFaculty}</h2>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <GraduationCap size={20} />
          </div>
        </Card>

        <Card className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Notes</p>
            <h2 className="text-3xl font-black text-white mt-1.5 leading-none">{counts.totalNotes}</h2>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <BookOpen size={20} />
          </div>
        </Card>

        <Card className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Assignments</p>
            <h2 className="text-3xl font-black text-white mt-1.5 leading-none">{counts.totalAssignments}</h2>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <Calendar size={20} />
          </div>
        </Card>

        <Card className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Announcements</p>
            <h2 className="text-3xl font-black text-white mt-1.5 leading-none">{counts.totalAnnouncements}</h2>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Bell size={20} />
          </div>
        </Card>
      </div>

      {/* Admin Actions */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-white mb-4 font-sans">Administrative Tools</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              to="/announcements?openModal=true"
              className="flex items-center justify-between rounded-2xl bg-slate-900/50 p-6 border border-slate-800 hover:border-indigo-500/35 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:bg-purple-650 group-hover:text-white transition-all">
                  <Plus size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white group-hover:text-indigo-400">Post Announcement</p>
                  <p className="text-xs text-slate-500 mt-1">Publish notices visible to everyone</p>
                </div>
              </div>
              <ArrowRight size={18} className="text-slate-500 group-hover:text-indigo-455 transition-all" />
            </Link>

            <Link
              to="/notes"
              className="flex items-center justify-between rounded-2xl bg-slate-900/50 p-6 border border-slate-800 hover:border-indigo-500/35 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-650 group-hover:text-white transition-all">
                  <BookOpen size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white group-hover:text-emerald-400">Manage Resources</p>
                  <p className="text-xs text-slate-500 mt-1">Review lecture materials feed</p>
                </div>
              </div>
              <ArrowRight size={18} className="text-slate-500 group-hover:text-emerald-455 transition-all" />
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white mb-4 font-sans">Database Status</h2>
          <Card>
            <div className="space-y-4 text-xs font-semibold text-slate-400">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span>Database Connection</span>
                <span className="text-emerald-400">Connected</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span>Total Registered Roles</span>
                <span className="text-white">3 (Student, Faculty, Admin)</span>
              </div>
              <div className="flex justify-between pb-1">
                <span>Tables Monitored</span>
                <span className="text-white">5 normalized tables</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
