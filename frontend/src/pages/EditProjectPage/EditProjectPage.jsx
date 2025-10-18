import React, { useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { date, object, string } from 'yup'
import { FiArrowLeft, FiCalendar, FiX } from 'react-icons/fi'

const ConfirmModal = ({ open, onCancel, onConfirm, changes }) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Confirm changes?</h3>

        <div className="text-sm text-gray-700 space-y-3 max-h-72 overflow-auto">
          {Object.entries(changes).map(([label, c]) => (
            <div key={label} className="flex items-start justify-between gap-3">
              <span className="font-medium">{label}:</span>
              <div className="text-right">
                <div className="text-gray-500 line-through">{String(c.before ?? '')}</div>
                <div className="text-green-700">{String(c.after ?? '')}</div>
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
  )
}

// Track only these fields; compare by `key`, show `label` in the modal
const FIELDS = [
  { key: 'proj_name',     label: 'Project Name' },
  { key: 'proj_desc',     label: 'Project Description' },
  { key: 'proj_deadline', label: 'Project Deadline' },
]

// helper: returns an object like { "Project Name": {before, after}, ... } only for changed fields
const pickChanges = (before, after, fields) => {
  const out = {}
  for (const { key, label } of fields) {
    const b = before?.[key] ?? ''
    const a = after?.[key] ?? ''
    if (b !== a) out[label] = { before: b, after: a }
  }
  return out
}

const EditProjectPage = ({ onSave }) => {
  const navigate = useNavigate()
  const { id } = useParams()
  const location = useLocation()

  // Expecting: navigate(`/projects/edit/${project.id}`, { state: { project } })
  const passedProject = location.state?.project || {}
  const proj = useMemo(() => passedProject, [passedProject])

  // Keep fields blank; placeholders show existing values
  const [projectData, setProjectData] = useState({
    id: id || proj.id || '',
    proj_name: '',
    proj_desc: '',
    proj_deadline: '', // yyyy-mm-dd
    proj_status: proj.proj_status ?? 'I',
    club: '' // not tracked for changes
  })
  const [errors, setErrors] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [pendingPayload, setPendingPayload] = useState(null)
  const [pendingChanges, setPendingChanges] = useState({})

  // Optional validation: only validate if a value is provided
  const validationSchema = object({
    proj_name: string().notRequired(),
    proj_desc: string().notRequired(),
    proj_deadline: date().nullable().typeError('Invalid date format'),
  })

  const handleInputChange = (field, value) => {
    setProjectData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const toValidate = {
      proj_name: projectData.proj_name || undefined,
      proj_desc: projectData.proj_desc || undefined,
      proj_deadline: projectData.proj_deadline || null,
    }

    try {
      await validationSchema.validate(toValidate, { abortEarly: false })
      setErrors({})

      // Merge blanks with existing values
      const merged = {
        id: projectData.id || proj.id,
        proj_name: (projectData.proj_name || '').trim() || proj.proj_name || '',
        proj_desc: (projectData.proj_desc || '').trim() || proj.proj_desc || '',
        proj_deadline: projectData.proj_deadline || (proj.proj_deadline || ''),
        proj_status: projectData.proj_status ?? proj.proj_status ?? 'I',
        club: (projectData.club || '').trim() || proj.club || '', // not tracked
      }

      // Only include changed fields (by key), but label them nicely for the modal
      const changes = pickChanges(proj, merged, FIELDS)

      if (Object.keys(changes).length === 0) {
        // nothing changed; just go back
        navigate('/projects')
        return
      }

      setPendingPayload(merged)
      setPendingChanges(changes)
      setShowModal(true)
    } catch (error) {
      const newError = {}
      if (error?.inner?.length) {
        error.inner.forEach(err => {
          if (err.path) newError[err.path] = err.message
        })
      } else if (error?.path) {
        newError[error.path] = error.message
      }
      setErrors(newError)
    }
  }

  const handleConfirmSave = async () => {
    try {
      if (typeof onSave === 'function') {
        await onSave(pendingPayload)
      } else {
        console.log('Saving project:', pendingPayload)
      }
      navigate('/projects')
    } finally {
      setShowModal(false)
    }
  }

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="hover:underline decoration-monash_blue pl-6 ">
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
                placeholder={proj.proj_name || 'Leave blank to keep current'}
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
                placeholder={proj.proj_desc || 'Leave blank to keep current'}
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
                {errors.proj_deadline ? errors.proj_deadline : 'Deadline'}
              </label>
              <div className="relative">
                <FiCalendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="date"
                  value={projectData.proj_deadline}
                  onChange={(e) => handleInputChange('proj_deadline', e.target.value)}
                  className={`w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.proj_deadline ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder={proj.proj_deadline || ''}
                />
              </div>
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
  )
}

export default EditProjectPage
