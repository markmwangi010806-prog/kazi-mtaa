
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import {
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { auth, db } from '../Firebase/config'

function Apply() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [job, setJob] = useState(null)
  const [jobLoading, setJobLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadJob() {
      try {
        const jobSnapshot = await getDoc(doc(db, 'jobs', id))

        if (jobSnapshot.exists()) {
          setJob({
            id: jobSnapshot.id,
            ...jobSnapshot.data(),
          })
        } else {
          setError('This job could not be found.')
        }
      } catch (err) {
        console.error('Job loading failed:', err)
        setError('Could not load this job. Please try again.')
      } finally {
        setJobLoading(false)
      }
    }

    loadJob()
  }, [id])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)

      if (currentUser) {
        setEmail(currentUser.email || '')
        setName((previousName) =>
          previousName || currentUser.displayName || ''
        )
      }
    })

    return () => unsubscribe()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!user) {
      navigate('/login')
      return
    }

    if (!job || !job.employerId) {
      setError('This job does not have a valid employer. Please contact the job poster.')
      return
    }

    if (name.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }

    try {
      setLoading(true)

      await addDoc(collection(db, 'applications'), {
        userId: user.uid,
        applicantName: name.trim(),
        email: user.email,
        phone: phone.trim(),
        message: message.trim(),
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        employerId: job.employerId,
        status: 'Pending',
        createdAt: serverTimestamp(),
      })

      setSubmitted(true)
    } catch (err) {
      console.error('Application submission failed:', err)
      setError('Could not submit your application. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (jobLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading job details...</p>
      </main>
    )
  }

  if (!job) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
        <div className="bg-white p-10 rounded-xl text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Job Not Found
          </h1>
          <p className="mt-3 text-red-600">{error}</p>
          <button
            onClick={() => navigate('/jobs')}
            className="mt-5 bg-blue-700 text-white px-6 py-3 rounded-lg"
          >
            Back to Jobs
          </button>
        </div>
      </main>
    )
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <div className="bg-white p-10 rounded-xl text-center shadow-sm max-w-lg w-full">
          <h1 className="text-2xl font-bold text-green-700">
            Application Submitted!
          </h1>
          <p className="text-slate-600 mt-4">
            Thank you, {name}. Your application for {job.title} at{' '}
            {job.company} has been successfully saved.
          </p>
          <button
            onClick={() => navigate('/jobs')}
            className="mt-6 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Browse More Jobs
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 py-16 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-blue-700 font-semibold">JOB APPLICATION</p>
          <h1 className="text-3xl font-bold text-slate-900 mt-3">
            Apply for This Job
          </h1>
          <p className="text-slate-600 mt-3">
            Complete the form below to submit your application.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
          <div className="mb-8 pb-6 border-b border-slate-200">
            <h2 className="text-xl font-bold text-slate-900">
              {job.title}
            </h2>
            <p className="text-slate-600 mt-1">{job.company}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your full name"
                required
                minLength={2}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                readOnly
                required
                className="w-full border border-slate-300 bg-slate-100 rounded-lg px-4 py-3 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="e.g. 0712345678"
                required
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Cover Message
              </label>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell the employer why you are suitable for this job..."
                rows={5}
                required
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            {error && (
              <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !user}
              className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white py-3 rounded-lg font-semibold"
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}

export default Apply
