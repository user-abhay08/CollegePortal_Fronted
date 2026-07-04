import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import noteService from '../services/noteService';
import Card from '../components/Card';
import { Search, Filter, Plus, FileText, Download, Trash, X, Link as LinkIcon, Upload } from 'lucide-react';

const NotesList = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filters state
  const [filters, setFilters] = useState({
    branch: user?.branch || '',
    semester: user?.semester || '',
    subject: '',
    search: ''
  });

  // Upload modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadData, setUploadData] = useState({
    title: '',
    description: '',
    subject: '',
    branch: user?.branch || '',
    semester: user?.semester || '',
    linkUrl: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  // Open modal automatically if query param present
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    if (query.get('openModal') === 'true' && user?.role?.name === 'faculty') {
      setIsModalOpen(true);
    }
  }, [location.search, user]);

  const fetchNotes = async (activeFilters = filters) => {
    setLoading(true);
    try {
      const data = await noteService.getAllNotes(activeFilters);
      setNotes(data);
    } catch (err) {
      console.error('Error fetching notes:', err.message);
      setError('Failed to fetch study notes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user]);

  const handleFilterChange = (e) => {
    const updatedFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(updatedFilters);
    fetchNotes(updatedFilters);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchNotes();
  };

  const handleUploadChange = (e) => {
    setUploadData({ ...uploadData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    setUploadError('');
    setUploadLoading(true);

    if (!uploadData.title || !uploadData.subject || !uploadData.branch || !uploadData.semester) {
      setUploadError('Title, Subject, Branch and Semester are required.');
      setUploadLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('title', uploadData.title);
      formData.append('description', uploadData.description);
      formData.append('subject', uploadData.subject);
      formData.append('branch', uploadData.branch);
      formData.append('semester', uploadData.semester);
      if (uploadData.linkUrl) {
        formData.append('linkUrl', uploadData.linkUrl);
      }
      if (selectedFile) {
        formData.append('file', selectedFile);
      }

      await noteService.createNote(formData);
      
      // Reset form
      setUploadData({
        title: '',
        description: '',
        subject: '',
        branch: user?.branch || '',
        semester: user?.semester || '',
        linkUrl: ''
      });
      setSelectedFile(null);
      setIsModalOpen(false);
      
      // Reload list
      fetchNotes();
    } catch (err) {
      setUploadError(err.response?.data?.message || 'Failed to upload note.');
    } finally {
      setUploadLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await noteService.deleteNote(id);
        setNotes(notes.filter(note => note.id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete note.');
      }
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
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in text-left">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-white m-0 tracking-tight">Study Notes & Materials</h1>
          <p className="text-slate-400 mt-1 text-sm font-medium">Browse lecture notes shared by college faculty.</p>
        </div>
        {user?.role?.name === 'faculty' && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="gradient-bg gradient-bg-hover flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md cursor-pointer"
          >
            <Plus size={16} /> Upload Notes
          </button>
        )}
      </div>

      {/* Filter and Search Panel */}
      <div className="glass rounded-2xl p-5 mb-8 border border-slate-800">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
              <Search size={16} />
            </div>
            <input
              type="text"
              name="search"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2 pl-9 pr-3 text-white placeholder-slate-650 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs"
              placeholder="Search by topic, faculty..."
            />
          </div>

          <div>
            <select
              name="branch"
              value={filters.branch}
              onChange={handleFilterChange}
              className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2 px-3 text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs cursor-pointer"
            >
              <option value="" className="bg-slate-900">All Branches</option>
              {branches.map(b => (
                <option key={b} value={b} className="bg-slate-900">{b}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              name="semester"
              value={filters.semester}
              onChange={handleFilterChange}
              className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2 px-3 text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs cursor-pointer"
            >
              <option value="" className="bg-slate-900">All Semesters</option>
              {semesters.map(s => (
                <option key={s} value={s} className="bg-slate-900">Semester {s}</option>
              ))}
            </select>
          </div>

          <div>
            <input
              type="text"
              name="subject"
              value={filters.subject}
              onChange={(e) => setFilters({ ...filters, subject: e.target.value })}
              onBlur={() => fetchNotes()}
              className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2 px-3 text-white placeholder-slate-650 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs"
              placeholder="Filter by Subject..."
            />
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <Filter size={14} /> Filter List
            </button>
          </div>
        </form>
      </div>

      {/* Notes Listing Grid */}
      {loading ? (
        <div className="flex h-40 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-indigo-500"></div>
        </div>
      ) : error ? (
        <div className="text-center py-12 text-red-400 font-semibold">{error}</div>
      ) : notes.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <Card key={note.id} className="flex flex-col justify-between h-full relative" title={note.title} subtitle={note.subject}>
              <div className="mt-2 text-sm text-slate-300 flex-grow leading-relaxed line-clamp-3">
                {note.description || 'No description provided.'}
              </div>
              
              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="rounded-lg bg-slate-850 px-2 py-1 text-[10px] font-bold text-slate-400 border border-slate-800">
                  {note.branch}
                </span>
                <span className="rounded-lg bg-slate-850 px-2 py-1 text-[10px] font-bold text-slate-400 border border-slate-800">
                  Sem {note.semester}
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-slate-400">
                <span>By Prof. {note.faculty?.name || 'Faculty'}</span>
                
                <div className="flex items-center gap-2">
                  {note.fileUrl && (
                    <a
                      href={note.fileUrl.startsWith('http') ? note.fileUrl : note.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500 hover:text-white transition-all cursor-pointer"
                      title="Open attachment"
                    >
                      <Download size={14} />
                    </a>
                  )}
                  {(note.facultyId === user?.id || user?.role?.name === 'admin') && (
                    <button
                      onClick={() => handleDelete(note.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                      title="Delete notes"
                    >
                      <Trash size={14} />
                    </button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="glass rounded-2xl p-12 text-center text-slate-500 border border-slate-800">
          No lecture notes match your active filter criteria.
        </div>
      )}

      {/* Upload Notes Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass w-full max-w-lg rounded-2xl border border-slate-800 p-6 shadow-2xl animate-fade-in text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-xl font-bold text-white">Upload New Lecture Notes</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X size={20} />
              </button>
            </div>

            {uploadError && (
              <div className="mt-4 rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-xs font-semibold text-red-400">
                {uploadError}
              </div>
            )}

            <form onSubmit={handleUploadSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300">Notes Title</label>
                <input
                  type="text"
                  name="title"
                  required
                  value={uploadData.title}
                  onChange={handleUploadChange}
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 mt-1 py-2 px-3 text-white placeholder-slate-650 focus:border-indigo-500 focus:outline-none text-xs"
                  placeholder="e.g. Unit 2: Relational Schema & Database Keys"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300">Description (Optional)</label>
                <textarea
                  name="description"
                  rows={2}
                  value={uploadData.description}
                  onChange={handleUploadChange}
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 mt-1 py-2 px-3 text-white placeholder-slate-650 focus:border-indigo-500 focus:outline-none text-xs"
                  placeholder="Provide details about covered chapters..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300">Subject Name</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={uploadData.subject}
                    onChange={handleUploadChange}
                    className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 mt-1 py-2 px-3 text-white placeholder-slate-650 focus:border-indigo-500 focus:outline-none text-xs"
                    placeholder="e.g. Database Systems"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300">Target Semester</label>
                  <select
                    name="semester"
                    required
                    value={uploadData.semester}
                    onChange={handleUploadChange}
                    className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 mt-1 py-2 px-3 text-white focus:border-indigo-500 focus:outline-none text-xs cursor-pointer"
                  >
                    <option value="" className="bg-slate-900">Select Semester</option>
                    {semesters.map(s => (
                      <option key={s} value={s} className="bg-slate-900">Semester {s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300">Target Branch</label>
                <select
                  name="branch"
                  required
                  value={uploadData.branch}
                  onChange={handleUploadChange}
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 mt-1 py-2 px-3 text-white focus:border-indigo-500 focus:outline-none text-xs cursor-pointer"
                >
                  <option value="" className="bg-slate-900">Select Branch</option>
                  {branches.map(b => (
                    <option key={b} value={b} className="bg-slate-900">{b}</option>
                  ))}
                </select>
              </div>

              <div className="border border-dashed border-slate-750 rounded-xl p-4 space-y-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Attach File or Link (at least one)</p>
                
                <div>
                  <label className="block text-[11px] font-medium text-slate-450">Local File Upload</label>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="block w-full text-xs text-slate-400 file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-[11px] file:font-semibold file:bg-indigo-500/10 file:text-indigo-400 hover:file:bg-indigo-500/20 file:cursor-pointer mt-1"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <div className="h-px bg-slate-800 flex-grow"></div>
                  <span className="text-[10px] text-slate-500 uppercase font-black">OR</span>
                  <div className="h-px bg-slate-800 flex-grow"></div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-450">External Link URL</label>
                  <div className="relative mt-1">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                      <LinkIcon size={14} />
                    </div>
                    <input
                      type="url"
                      name="linkUrl"
                      value={uploadData.linkUrl}
                      onChange={handleUploadChange}
                      className="block w-full rounded-xl border border-slate-700 bg-slate-950/40 py-2 pl-9 pr-3 text-white placeholder-slate-650 focus:border-indigo-500 focus:outline-none text-xs"
                      placeholder="https://drive.google.com/..."
                    />
                  </div>
                </div>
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
                  disabled={uploadLoading}
                  className="gradient-bg gradient-bg-hover flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md cursor-pointer"
                >
                  {uploadLoading ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  ) : (
                    <>
                      <Upload size={14} /> Upload Materials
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

export default NotesList;
