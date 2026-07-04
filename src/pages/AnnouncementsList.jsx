import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import announcementService from '../services/announcementService';
import Card from '../components/Card';
import { Bell, Plus, Trash, X, User, Megaphone } from 'lucide-react';

const AnnouncementsList = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Post modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [postData, setPostData] = useState({ title: '', content: '' });
  const [postLoading, setPostLoading] = useState(false);
  const [postError, setPostError] = useState('');

  // Open modal automatically if query param present
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    if (query.get('openModal') === 'true' && (user?.role?.name === 'faculty' || user?.role?.name === 'admin')) {
      setIsModalOpen(true);
    }
  }, [location.search, user]);

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const data = await announcementService.getAllAnnouncements();
      setAnnouncements(data);
    } catch (err) {
      console.error('Error fetching announcements:', err.message);
      setError('Failed to fetch announcements.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handlePostChange = (e) => {
    setPostData({ ...postData, [e.target.name]: e.target.value });
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    setPostError('');
    setPostLoading(true);

    if (!postData.title || !postData.content) {
      setPostError('Title and content are required.');
      setPostLoading(false);
      return;
    }

    try {
      await announcementService.createAnnouncement(postData);
      setPostData({ title: '', content: '' });
      setIsModalOpen(false);
      fetchAnnouncements();
    } catch (err) {
      setPostError(err.response?.data?.message || 'Failed to post announcement.');
    } finally {
      setPostLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this announcement?')) {
      try {
        await announcementService.deleteAnnouncement(id);
        setAnnouncements(announcements.filter(ann => ann.id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete announcement.');
      }
    }
  };

  const roleColors = {
    admin: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    faculty: 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-black text-white m-0 tracking-tight">Notice Board</h1>
          <p className="text-slate-400 mt-1 text-sm font-medium">Keep track of the latest updates, exams, and event notices.</p>
        </div>
        {(user?.role?.name === 'faculty' || user?.role?.name === 'admin') && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="gradient-bg gradient-bg-hover flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md cursor-pointer"
          >
            <Plus size={16} /> Post Announcement
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex h-40 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-indigo-500"></div>
        </div>
      ) : error ? (
        <div className="text-center py-12 text-red-400 font-semibold">{error}</div>
      ) : announcements.length > 0 ? (
        <div className="relative border-l border-slate-800 pl-6 space-y-8">
          {announcements.map((ann) => (
            <div key={ann.id} className="relative">
              {/* Timeline marker */}
              <div className="absolute -left-[35px] mt-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 border-2 border-indigo-500">
                <div className="h-1.5 w-1.5 rounded-full bg-indigo-500"></div>
              </div>

              <div className="glass-card rounded-2xl p-6 border border-slate-850 hover:border-slate-700/50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <h2 className="text-lg font-bold text-white m-0 tracking-tight flex items-center gap-2">
                      <Megaphone size={16} className="text-indigo-400" /> {ann.title}
                    </h2>
                    <div className="flex items-center gap-2 mt-2 text-xs font-medium text-slate-400">
                      <User size={12} />
                      <span>{ann.author?.name || 'Faculty Member'}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold capitalize ${roleColors[ann.author?.role?.name] || 'bg-slate-800 text-slate-400'}`}>
                        {ann.author?.role?.name || 'Faculty'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold text-slate-500 whitespace-nowrap">
                      {new Date(ann.created_at || ann.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                    {(ann.postedBy === user?.id || user?.role?.name === 'admin') && (
                      <button
                        onClick={() => handleDelete(ann.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                        title="Delete notice"
                      >
                        <Trash size={12} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-4 text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {ann.content}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass rounded-2xl p-12 text-center text-slate-500 border border-slate-850">
          No notices posted on the board yet.
        </div>
      )}

      {/* Post Announcement Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass w-full max-w-lg rounded-2xl border border-slate-800 p-6 shadow-2xl animate-fade-in text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-xl font-bold text-white">Post New Announcement</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X size={20} />
              </button>
            </div>

            {postError && (
              <div className="mt-4 rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-xs font-semibold text-red-400">
                {postError}
              </div>
            )}

            <form onSubmit={handlePostSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300">Notice Title</label>
                <input
                  type="text"
                  name="title"
                  required
                  value={postData.title}
                  onChange={handlePostChange}
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 mt-1 py-2 px-3 text-white placeholder-slate-650 focus:border-indigo-500 focus:outline-none text-xs"
                  placeholder="e.g. Schedule for Mid-Term Examinations (Fall 2026)"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300">Notice Content</label>
                <textarea
                  name="content"
                  required
                  rows={6}
                  value={postData.content}
                  onChange={handlePostChange}
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 mt-1 py-2 px-3 text-white placeholder-slate-650 focus:border-indigo-500 focus:outline-none text-xs"
                  placeholder="Write the notice details here. Include dates, venues, links or contact persons if relevant..."
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-bold text-slate-300 hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={postLoading}
                  className="gradient-bg gradient-bg-hover flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md cursor-pointer"
                >
                  {postLoading ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  ) : (
                    <>
                      <Megaphone size={14} /> Publish Notice
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnnouncementsList;
