import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { date, object, string } from 'yup';
import { FiArrowLeft, FiCalendar, FiX } from 'react-icons/fi';
import { updateProjectAPI } from "@/apis/project.jsx";

import { getUserInfoLS } from "@/utils/index.jsx";
import { getClubProjectsAPI } from "@/apis/project.jsx";

const ConfirmModal = ({ open, onCancel, onConfirm, changes }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Confirm changes?</h3>

        <div className="text-sm text-gray-700 space-y-3 max-h-72 overflow-auto">
          {Object.entries(changes).map(([label, c]) => (
            <div key={label} className="flex items-start justify-between gap-3">
              <span className="font-medium">{label}:</span>
              <div className="text-right">
                <div className="text-green-700">
                  {label === 'Project Deadline' && c.after
                    ? new Date(c.after).toLocaleDateString('en-US', {
                        month: '2-digit',
                        day: '2-digit',
                        year: 'numeric',
                      })
                    : String(c.after ?? '')}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onCancel} className="px-4 py-2 text-sm rounded-md border border-gray-300 hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={onConfirm} className="px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700">
            Confirm & Save
          </button>
        </div>
      </div>
    </div>
  );
};

const formatToMMDDYYYY = (dateStr) => {
  if (!dateStr) return '';
  
  const date = new Date(dateStr);
  
  if (isNaN(date.getTime())) {
    return '';
  }
  
  return date.toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric'
  });
};

// fields shown in confirm modal
const FIELDS = [
  { key: 'proj_name',     label: 'Project Name' },
  { key: 'proj_desc',     label: 'Project Description' },
  { key: 'proj_deadline', label: 'Project Deadline' },
];

const pickChanges = (before, after, fields) => {
  const out = {};
  for (const { key, label } of fields) {
    const b = before?.[key] ?? '';
    const a = after?.[key] ?? '';
    if (b !== a) out[label] = { before: b, after: a };
  }
  return out;
};

const toDateOnly = (d) => {
  if (!d) return '';
  if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  const dt = new Date(d);
  return Number.isNaN(dt.getTime()) ? '' : dt.toISOString().slice(0, 10);
};

const EditProjectPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const user = getUserInfoLS() || {};

  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [original, setOriginal] = useState(null); // fetched project

  // form state (empty; placeholders show original)
  const [projectData, setProjectData] = useState({
    proj_name: '',
    proj_desc: '',
    proj_deadline: ''
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [pendingPayload, setPendingPayload] = useState(null);
  const [pendingChanges, setPendingChanges] = useState({});

  // Get current date for validation (same as ProjectFormPage)
  const today = new Date();
  const tzOffset = today.getTimezoneOffset() * 60000;
  const todayYMD = new Date(today - tzOffset).toISOString().slice(0, 10);

  // validation: only validate if values provided
  const validationSchema = object({
    proj_name: string().notRequired(),
    proj_desc: string().notRequired(),
    proj_deadline: date().nullable().typeError('Invalid date format').test(
        'future-date', 
        'Project due date is invalid', 
        (v) => !v || v > today // Only validate if a date is provided and it must be future
      ),
  });

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      if (!id) {
        setFetchError('Missing project id');
        setLoading(false);
        return;
      }
      try {
        const res = await getClubProjectsAPI(user.club_id);
        const list = res?.data || [];
        const proj =
          list.find(p => String(p.proj_id) === String(id)) ||
          list.find(p => String(p.id) === String(id)); // fallback if API used `id`

        if (!proj) throw new Error('Project not found');
        if (!cancelled) {
          setOriginal(proj);
        }
      } catch (e) {
        if (!cancelled) setFetchError(e?.message || 'Failed to fetch project');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    run();
    return () => { cancelled = true; };
  }, [id, user.club_id]);

  const handleInputChange = (field, value) => {
    setProjectData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!original) {
      navigate('/projects');
      return;
    }

    const toValidate = {
      proj_name: projectData.proj_name || undefined,
      proj_desc: projectData.proj_desc || undefined,
      proj_deadline: projectData.proj_deadline || null,
    };

    try {
      await validationSchema.validate(toValidate, { abortEarly: false });
      setErrors({});

      const merged = {
        proj_id: original.proj_id ?? original.id,
        proj_name: (projectData.proj_name || '').trim() || (original.proj_name || ''),
        proj_desc: (projectData.proj_desc || '').trim() || (original.proj_desc || ''),
        proj_deadline: projectData.proj_deadline || (original.proj_deadline || ''),
        // preserve fields not edited here (status / club)
        proj_status: original.proj_status ?? 'I',
        club_id: original.club_id,
      };

      // For the confirm modal diff, compare readable date-only strings
      const readableBefore = { ...original, proj_deadline: toDateOnly(original.proj_deadline) };
      const readableAfter  = { ...merged,   proj_deadline: toDateOnly(merged.proj_deadline) };
      const changes = pickChanges(readableBefore, readableAfter, FIELDS);

      if (Object.keys(changes).length === 0) {
        navigate('/projects');
        return;
      }

      setPendingPayload(merged);
      setPendingChanges(changes);
      setShowModal(true);
    } catch (error) {
      const newError = {};
      if (error?.inner?.length) {
        error.inner.forEach(err => {
          if (err.path) newError[err.path] = err.message;
        });
      } else if (error?.path) {
        newError[error.path] = error.message;
      }
      setErrors(newError);
    }
  };

  const handleConfirmSave = async () => {
    try {
      if (pendingPayload) {
        await updateProjectAPI(pendingPayload.proj_id, {
          proj_name: pendingPayload.proj_name,
          proj_desc: pendingPayload.proj_desc,
          proj_deadline: toDateOnly(pendingPayload.proj_deadline), 
          proj_status: pendingPayload.proj_status,
          club_id: pendingPayload.club_id
        });
      }
      navigate('/projects');
    } finally {
      setShowModal(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (fetchError || !original) {
    return (
      <div className="min-h-screen p-6">
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center text-gray-600 hover:text-blue-600 transition-colors text-lg mb-4"
        >
          <FiArrowLeft size={20} />
          <span className="ml-2">Back</span>
        </button>
        <p className="text-red-600">Error: {fetchError || 'Project not found'}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="hover:underline decoration-monash_blue pl-6">
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center text-gray-600 hover:text-monash_blue hover:underline transition-colors text-lg"
        >
          <FiArrowLeft size={20} />
          <p>Back</p>
        </button>
      </div>

      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">Edit Project</h1>
        <button
          onClick={() => navigate('/projects')}
          className="text-gray-400 hover:text-gray-600 transition-colors p-2"
        >
          <FiX size={24} />
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Information Section */}
          <section className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Information</h2>

            {/* Project Name */}
            <div className="mb-6">
              <label className={`block text-sm font-medium mb-3 ${errors.proj_name ? 'text-red-700' : 'text-gray-700'}`}>
                {errors.proj_name ? errors.proj_name : 'Project Name'}
              </label>
              <input
                type="text"
                value={projectData.proj_name}
                onChange={(e) => handleInputChange('proj_name', e.target.value)}
                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg ${
                  errors.proj_name ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder={original.proj_name || 'Leave blank to keep current'}
              />
            </div>

            {/* Project Description */}
            <div>
              <label className={`block text-sm font-medium mb-3 ${errors.proj_desc ? 'text-red-700' : 'text-gray-700'}`}>
                {errors.proj_desc ? errors.proj_desc : 'Project Description'}
              </label>
              <textarea
                value={projectData.proj_desc}
                onChange={(e) => handleInputChange('proj_desc', e.target.value)}
                rows={4}
                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
                  errors.proj_desc ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder={original.proj_desc || 'Leave blank to keep current'}
              />
            </div>
          </section>

          {/* Divider */}
          <div className="border-t border-gray-200"></div>

          {/* Deadline Section */}
          <section className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Project Deadline</h2>

            <div>
              <label className={`block text-sm font-medium mb-2 ${errors.proj_deadline ? 'text-red-700' : 'text-gray-700'}`}>
                {errors.proj_deadline ? errors.proj_deadline : 'Project Due Date'}
              </label>
              <div className="relative">
                <FiCalendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="date"
                  value={projectData.proj_deadline}
                  onChange={(e) => handleInputChange('proj_deadline', e.target.value)}
                  min = {todayYMD}
                  className={`w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.proj_deadline ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
              </div>
              <p className="text-sm text-gray-500 mt-1">
                  {formatToMMDDYYYY(original.proj_deadline)}
                </p>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex space-x-4 pt-8 sticky bottom-0 py-4">
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="flex-1 py-4 px-6 border-2 border-gray-300 rounded-xl bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-4 px-6 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>

      <ConfirmModal
        open={showModal}
        changes={pendingChanges}
        onCancel={() => setShowModal(false)}
        onConfirm={handleConfirmSave}
      />
    </div>
  );
};

export default EditProjectPage;
