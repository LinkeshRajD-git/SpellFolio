import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { FileText, Trash2, Eye, Calendar, Target, Loader2, Plus, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function MyResumes() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      fetchResumes();
    }
  }, [user]);

  const fetchResumes = async () => {
    try {
      const response = await fetch(`/api/resume/list?firebaseUid=${user.uid}`);
      const data = await response.json();

      if (response.ok) {
        setResumes(data.resumes || []);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      console.error('Failed to fetch resumes:', error);
      toast.error('Failed to load resumes');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this resume?')) return;

    setDeleting(id);
    try {
      const response = await fetch(`/api/resume/${id}?firebaseUid=${user.uid}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setResumes(resumes.filter(r => r.id !== id));
        toast.success('Resume deleted');
      } else {
        throw new Error('Failed to delete');
      }
    } catch (error) {
      toast.error('Failed to delete resume');
    } finally {
      setDeleting(null);
    }
  };

  const handleView = (id) => {
    router.push(`/resume/${id}`);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-emerald-50 via-white to-green-50">
        <Loader2 className="animate-spin text-emerald-600" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 via-white to-green-50">
      <main className="container mx-auto px-4 py-8 pt-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gradient mb-2">My Resumes</h1>
              <p className="text-gray-500">Manage your saved resumes</p>
            </div>
            <button
              onClick={() => router.push('/builder')}
              className="bg-linear-to-r from-emerald-600 to-green-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
            >
              <Plus size={20} />
              Create New
            </button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-emerald-600" size={40} />
            </div>
          )}

          {/* Empty State */}
          {!loading && resumes.length === 0 && (
            <div className="text-center py-20 glass-card rounded-2xl">
              <div className="w-20 h-20 bg-linear-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileText className="text-gray-400" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No resumes yet</h3>
              <p className="text-gray-500 mb-6">Create your first AI-powered resume to get started</p>
              <button
                onClick={() => router.push('/builder')}
                className="bg-linear-to-r from-emerald-600 to-green-600 text-white px-6 py-3 rounded-xl font-semibold"
              >
                Create Resume
              </button>
            </div>
          )}

          {/* Resumes Grid */}
          {!loading && resumes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume) => (
                <div
                  key={resume.id}
                  className="glass-card p-6 rounded-2xl border border-white/50 hover:shadow-xl transition-all group"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-linear-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center">
                      <FileText className="text-white" size={24} />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(resume.atsScore)}`}>
                      <Target className="inline-block mr-1" size={14} />
                      {resume.atsScore || 0}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="font-bold text-gray-800 text-lg mb-1 line-clamp-1">
                    {resume.name || 'Untitled Resume'}
                  </h3>
                  <p className="text-sm text-emerald-600 font-medium mb-3">
                    {resume.jobRole}
                  </p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar size={12} />
                    {formatDate(resume.createdAt)}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => handleView(resume.id)}
                      className="flex-1 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl text-sm font-medium hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2"
                    >
                      <Eye size={16} />
                      View
                    </button>
                    <button
                      onClick={() => handleDelete(resume.id)}
                      disabled={deleting === resume.id}
                      className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {deleting === resume.id ? (
                        <Loader2 className="animate-spin" size={16} />
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Info Note */}
          {!loading && resumes.length > 0 && (
            <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start gap-3">
              <AlertCircle className="text-emerald-500 shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-sm text-emerald-800 font-medium">Cloud Storage</p>
                <p className="text-xs text-emerald-600">
                  Your resumes are securely stored in Firebase Cloud. You can access them anytime from any device.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
