import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import { User, Mail, BookOpen, Calendar, FileText, Lock, CheckCircle, Image } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    branch: user?.branch || '',
    year: user?.year || '',
    semester: user?.semester || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
    password: ''
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    setLoading(true);

    try {
      const payload = { ...formData };
      if (!payload.password) {
        delete payload.password;
      }
      
      await updateProfile(payload);
      setSuccess('Profile updated successfully!');
      setFormData(prev => ({ ...prev, password: '' }));
    } catch (err) {
      setError(err || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const branches = [
    'Computer Science & Engineering',
    'Information Technology',
    'Electronics & Communication',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering'
  ];
  const years = [1, 2, 3, 4];
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in text-left">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white m-0 tracking-tight">Profile Settings</h1>
        <p className="text-slate-400 mt-1 text-sm font-medium">Manage your personal credentials and academic information.</p>
      </div>

      <Card>
        {success && (
          <div className="mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-sm font-semibold text-emerald-400 flex items-center gap-2">
            <CheckCircle size={18} /> {success}
          </div>
        )}
        
        {error && (
          <div className="mb-4 rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-sm font-semibold text-red-400">
            {error}
          </div>
        )}

        <div className="flex items-center gap-4 border-b border-slate-800 pb-6 mb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            {formData.avatar ? (
              <img src={formData.avatar} alt="avatar" className="h-full w-full rounded-full object-cover" />
            ) : (
              <User size={32} />
            )}
          </div>
          <div>
            <h2 className="text-lg font-bold text-white leading-none">{user?.name}</h2>
            <p className="text-xs text-slate-400 mt-2.5 capitalize font-semibold">Role: {user?.role?.name}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-350">Full Name</label>
              <div className="relative mt-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <User size={16} />
                </div>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2.5 pl-10 pr-4 text-white text-xs placeholder-slate-650 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-350">Email Address</label>
              <div className="relative mt-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Mail size={16} />
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2.5 pl-10 pr-4 text-white text-xs placeholder-slate-650 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-350">Profile Picture URL</label>
              <div className="relative mt-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Image size={16} />
                </div>
                <input
                  type="url"
                  name="avatar"
                  value={formData.avatar}
                  onChange={handleChange}
                  placeholder="https://example.com/avatar.jpg"
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2.5 pl-10 pr-4 text-white text-xs placeholder-slate-650 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-350">Branch Department</label>
              <div className="relative mt-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <BookOpen size={16} />
                </div>
                <select
                  name="branch"
                  required
                  value={formData.branch}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2.5 pl-10 pr-4 text-white text-xs focus:border-indigo-500 focus:outline-none cursor-pointer"
                >
                  <option value="" className="bg-slate-900">Select Branch</option>
                  {branches.map((b) => (
                    <option key={b} value={b} className="bg-slate-900">{b}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {user?.role?.name === 'student' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-355">Academic Year</label>
                <div className="relative mt-1">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <Calendar size={16} />
                  </div>
                  <select
                    name="year"
                    required
                    value={formData.year}
                    onChange={handleChange}
                    className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2.5 pl-10 pr-4 text-white text-xs focus:border-indigo-500 focus:outline-none cursor-pointer"
                  >
                    {years.map((y) => (
                      <option key={y} value={y} className="bg-slate-900">{y} Year</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-355">Academic Semester</label>
                <div className="relative mt-1">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <Calendar size={16} />
                  </div>
                  <select
                    name="semester"
                    required
                    value={formData.semester}
                    onChange={handleChange}
                    className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2.5 pl-10 pr-4 text-white text-xs focus:border-indigo-500 focus:outline-none cursor-pointer"
                  >
                    {semesters.map((s) => (
                      <option key={s} value={s} className="bg-slate-900">Semester {s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-350">Short Bio</label>
            <div className="relative mt-1">
              <div className="pointer-events-none absolute top-3 left-0 flex items-start pl-3 text-slate-500">
                <FileText size={16} />
              </div>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={3}
                placeholder="Write a few lines about your interests..."
                className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2.5 pl-10 pr-4 text-white text-xs placeholder-slate-650 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 mt-6">
            <h3 className="text-sm font-bold text-white mb-2">Change Password</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-350">New Password (leave empty to keep current)</label>
              <div className="relative mt-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Lock size={16} />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2.5 pl-10 pr-4 text-white text-xs placeholder-slate-650 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="gradient-bg gradient-bg-hover rounded-xl px-6 py-2.5 text-xs font-bold text-white shadow-md cursor-pointer"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              ) : (
                'Save Profile Updates'
              )}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Profile;
