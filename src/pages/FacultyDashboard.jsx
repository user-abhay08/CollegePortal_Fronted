import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import dashboardService from '../services/dashboardService';
import noteService from '../services/noteService';
import Card from '../components/Card';
import { BookOpen, Calendar, Bell, Plus, ArrowRight, Upload } from 'lucide-react';

const FacultyDashboard = () => {
  const { user } = useAuth();
  const [counts, setCounts] = useState({ myNotes: 0, myAssignments: 0, myAnnouncements: 0 });
  const [recentNotes, setRecentNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const countsData = await dashboardService.getDashboardCounts();
        setCounts(countsData);

        // Fetch notes to display faculty's recent uploads
        const notesData = await noteService.getAllNotes({ branch: user.branch });
        // filter notes uploaded by this specific faculty
        const myNotesList = notesData.filter(note => note.facultyId === user.id);
        setRecentNotes(myNotesList.slice(0, 3));
      } catch (error) {
        console.error('Error loading faculty dashboard data:', error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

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
            Welcome, Professor <span className="gradient-text">{user.name}</span>!
          </h1>
          <p className="text-slate-400 mt-2 text-sm font-medium">
            Manage study materials, set assignment timelines, and publish announcements for your branch.
          </p>
        </div>
        <div>
          <span className="rounded-xl bg-slate-805/80 px-4 py-2 text-xs font-bold text-indigo-400 border border-indigo-500/25">
            Faculty: {user.branch || 'All Branches'}
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-8">
        <Link to="/notes" className="block">
          <Card className="flex items-center justify-between group">
            <div>
              <p className="text-sm font-bold text-slate-400">My Uploaded Notes</p>
              <h2 className="text-4xl font-extrabold text-white mt-2 leading-none">{counts.myNotes}</h2>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-400 mt-4 group-hover:text-indigo-300">
                Go to notes panel <ArrowRight size={12} />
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
              <p className="text-sm font-bold text-slate-400">My Assignments</p>
              <h2 className="text-4xl font-extrabold text-white mt-2 leading-none">{counts.myAssignments}</h2>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-400 mt-4 group-hover:text-indigo-300">
                Manage tasks <ArrowRight size={12} />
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
              <p className="text-sm font-bold text-slate-400">My Notices</p>
              <h2 className="text-4xl font-extrabold text-white mt-2 leading-none">{counts.myAnnouncements}</h2>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-400 mt-4 group-hover:text-indigo-300">
                View board <ArrowRight size={12} />
              </span>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-650 group-hover:text-white transition-all border border-purple-500/20">
              <Bell size={24} />
            </div>
          </Card>
        </Link>
      </div>

      {/* Main split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left: Quick Actions and Recent notes */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Quick Management Links</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Link
                to="/notes?openModal=true"
                className="flex flex-col items-center justify-center rounded-2xl bg-slate-900/50 p-6 border border-slate-800 hover:border-indigo-500/35 transition-all text-center group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <Upload size={20} />
                </div>
                <p className="text-sm font-bold text-white">Upload Notes</p>
                <p className="text-[10px] text-slate-500 mt-1">PDF, Slide, or Image</p>
              </Link>

              <Link
                to="/assignments?openModal=true"
                className="flex flex-col items-center justify-center rounded-2xl bg-slate-900/50 p-6 border border-slate-800 hover:border-indigo-500/35 transition-all text-center group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 mb-3 group-hover:bg-amber-600 group-hover:text-white transition-all">
                  <Plus size={20} />
                </div>
                <p className="text-sm font-bold text-white">Create Assignment</p>
                <p className="text-[10px] text-slate-500 mt-1">Set due dates & guides</p>
              </Link>

              <Link
                to="/announcements?openModal=true"
                className="flex flex-col items-center justify-center rounded-2xl bg-slate-900/50 p-6 border border-slate-800 hover:border-indigo-500/35 transition-all text-center group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 mb-3 group-hover:bg-purple-600 group-hover:text-white transition-all">
                  <Plus size={20} />
                </div>
                <p className="text-sm font-bold text-white">Post Announcement</p>
                <p className="text-[10px] text-slate-500 mt-1">Notify all students</p>
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-4">My Recent Uploads</h2>
            {recentNotes.length > 0 ? (
              <div className="space-y-4">
                {recentNotes.map((note) => (
                  <div key={note.id} className="glass-card rounded-2xl p-5 border border-slate-850 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-white text-sm">{note.title}</h3>
                      <p className="text-xs text-slate-450 mt-1">
                        Subject: {note.subject} | Branch: {note.branch} (Sem {note.semester})
                      </p>
                    </div>
                    <span className="text-[10px] font-bold bg-slate-800 text-slate-400 px-2.5 py-1 rounded-xl">
                      {new Date(note.created_at || note.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-8 text-center text-slate-500 border border-slate-850">
                You haven't uploaded any study notes yet. Click Upload Notes to start!
              </div>
            )}
          </div>
        </div>

        {/* Right: profile snippet */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Department Info</h2>
          <Card>
            <div className="space-y-4 text-sm">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-slate-500 block text-xs font-semibold">Active Subject Scope</span>
                <span className="text-white font-medium mt-1 inline-block">All subjects related to {user.branch}</span>
              </div>
              <div className="border-b border-slate-800 pb-3">
                <span className="text-slate-500 block text-xs font-semibold">Registered Email</span>
                <span className="text-white font-medium mt-1 inline-block">{user.email}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-xs font-semibold">Short Bio</span>
                <p className="text-slate-300 mt-1 text-xs leading-relaxed italic">
                  {user.bio || '"No bio updated yet. Go to edit profile page to add bio details."'}
                </p>
              </div>
              <Link to="/profile" className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300 pt-2">
                Edit Profile details <ArrowRight size={12} />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
