
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth, db } from '../firebase/config'
import {
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore'
import {
  BriefcaseBusiness,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react'

function PostJob() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    category: 'Technology',
    type: 'Full-time',
    description: '',
    location: '',
    salary: '',
    contactEmail: '',
    phone: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const user = auth.currentUser

    if (!user) {
      navigate('/login')
      return
    }

    if (formData.description.trim().length < 30) {
      setError('Please provide a job description of at least 30 characters.')
      return
    }

    try {
      setLoading(true)

      await addDoc(collection(db, 'jobs'), {
        ...formData,
        title: formData.title.trim(),
        company: formData.company.trim(),
        description: formData.description.trim(),
        location: formData.location.trim(),
        salary: formData.salary.trim(),
        contactEmail: formData.contactEmail.trim(),
        phone: formData.phone.trim(),
        employerId: user.uid,
        employerEmail: user.email,
        createdAt: serverTimestamp(),
      })

      navigate('/jobs')
    } catch (err) {
      console.error('Job submission failed:', err)
      setError('Could not post your job. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <BriefcaseBusiness size={30} />
          </div>

          <h1 className="mt-5 text-3xl font-bold text-slate-900 sm:text-4xl">
            Post a Job
          </h1>

          <p className="mt-3 text-slate-600">
            Find the right people for your opportunity across Kenya.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-10"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Job Title
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Frontend Developer"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Company Name
            </label>
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Tech Solutions Kenya"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Job Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Technology</option>
                <option>Business</option>
                <option>Finance</option>
                <option>Marketing</option>
                <option>Education</option>
                <option>Healthcare</option>
                <option>Customer Support</option>
                <option>Engineering</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Employment Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Internship</option>
                <option>Remote</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Job Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the responsibilities, requirements and qualifications..."
              rows={6}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Job Location
            </label>
            <div className="flex items-center rounded-lg border border-slate-300 px-4">
              <MapPin size={19} className="text-slate-400" />
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Nairobi, Thika, Remote"
                required
                className="w-full px-3 py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Salary (KSh)
            </label>
            <input
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="e.g. 30,000 - 50,000 per month or Negotiable"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Contact Email
            </label>
            <div className="flex items-center rounded-lg border border-slate-300 px-4">
              <Mail size={19} className="text-slate-400" />
              <input
                name="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={handleChange}
                placeholder="e.g. careers@company.com"
                required
                className="w-full px-3 py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Contact Phone Number
            </label>
            <div className="flex items-center rounded-lg border border-slate-300 px-4">
              <Phone size={19} className="text-slate-400" />
              <input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 0712345678"
                required
                className="w-full px-3 py-3 outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-700 py-3.5 font-semibold text-white hover:bg-blue-800 disabled:bg-blue-400"
          >
            {loading ? 'Posting Job...' : 'Publish Job'}
          </button>
        </form>
      </div>
    </main>
  )
}

export default PostJob
