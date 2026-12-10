
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../Firebase/config'
import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  Banknote,
  ArrowLeft,
} from 'lucide-react'

const sampleJobs = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'Tech Solutions Kenya',
    location: 'Nairobi',
    salary: 'KSh 45,000/month',
    type: 'Full-time',
    description: 'We are looking for a creative Frontend Developer to build responsive and user-friendly web applications.',
    requirements: [
      'Knowledge of HTML, CSS and JavaScript',
      'Basic experience with React',
      'Good problem-solving skills',
      'Ability to work with a team',
    ],
  },
  {
    id: '2',
    title: 'Customer Support Agent',
    company: 'Digital Connect Ltd',
    location: 'Thika',
    salary: 'KSh 30,000/month',
    type: 'Full-time',
    description: 'Help customers with questions, provide support and maintain positive customer relationships.',
    requirements: [
      'Good communication skills',
      'Basic computer skills',
      'Customer service knowledge',
      'Ability to solve customer problems',
    ],
  },
  {
    id: '3',
    title: 'Graphic Designer',
    company: 'Creative Hub Kenya',
    location: 'Remote',
    salary: 'KSh 35,000/month',
    type: 'Remote',
    description: 'Create attractive graphics and visual content for digital platforms and business campaigns.',
    requirements: [
      'Knowledge of graphic design principles',
      'Creativity and attention to detail',
      'Experience with design software',
      'A portfolio of design work',
    ],
  },
  {
    id: '4',
    title: 'Data Entry Assistant',
    company: 'Kenya Business Group',
    location: 'Nairobi',
    salary: 'KSh 25,000/month',
    type: 'Part-time',
    description: 'Enter, organize and maintain accurate business information in company records.',
    requirements: [
      'Basic computer skills',
      'Good typing accuracy',
      'Attention to detail',
      'Basic Microsoft Excel knowledge',
    ],
  },
  {
    id: '5',
    title: 'Sales Representative',
    company: 'Smart Retail Kenya',
    location: 'Thika',
    salary: 'KSh 28,000/month',
    type: 'Full-time',
    description: 'Promote products, assist customers and help the company reach its sales targets.',
    requirements: [
      'Good communication skills',
      'Customer service skills',
      'Confidence when speaking to customers',
      'Ability to work towards targets',
    ],
  },
  {
    id: '6',
    title: 'Virtual Assistant',
    company: 'Remote Work Africa',
    location: 'Remote',
    salary: 'KSh 40,000/month',
    type: 'Remote',
    description: 'Provide remote administrative support, manage schedules and assist with everyday business tasks.',
    requirements: [
      'Basic computer skills',
      'Good written communication',
      'Time management skills',
      'Knowledge of email and office applications',
    ],
  },
]

function JobDetails() {
  const { id } = useParams()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadJob() {
      setLoading(true)
      setError('')

      const sampleJob = sampleJobs.find((item) => item.id === id)

      if (sampleJob) {
        setJob(sampleJob)
        setLoading(false)
        return
      }

      try {
        const jobRef = doc(db, 'jobs', id)
        const jobSnapshot = await getDoc(jobRef)

        if (!active) return

        if (jobSnapshot.exists()) {
          const data = jobSnapshot.data()

          setJob({
            id: jobSnapshot.id,
            ...data,
            salary: data.salary?.toLowerCase().includes('ksh')
              ? data.salary
              : `KSh ${data.salary || 'Negotiable'}`,
            requirements: Array.isArray(data.requirements)
              ? data.requirements
              : (data.requirements || '')
                  .split('\n')
                  .map((item) => item.trim())
                  .filter(Boolean),
          })
        } else {
          setJob(null)
        }
      } catch (err) {
        console.error('Could not load job details:', err)

        if (active) {
          setError('Could not load this job. Please try again.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadJob()

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Loading job details...</p>
      </main>
    )
  }

  if (error || !job) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            {error ? 'Unable to Load Job' : 'Job Not Found'}
          </h1>

          <p className="text-slate-600 mt-3">
            {error || 'This job listing does not exist.'}
          </p>

          <Link
            to="/jobs"
            className="inline-block mt-6 text-blue-700 font-semibold"
          >
            Back to Jobs
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-blue-700 font-semibold mb-8"
        >
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">

          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
            {job.type}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-5">
            {job.title}
          </h1>

          <p className="text-lg text-slate-600 mt-2">
            {job.company}
          </p>

          <div className="grid sm:grid-cols-2 gap-5 mt-8 text-slate-600">
            <p className="flex items-center gap-2">
              <MapPin size={19} />
              {job.location}
            </p>

            <p className="flex items-center gap-2">
              <Banknote size={19} />
              {job.salary}
            </p>

            <p className="flex items-center gap-2">
              <BriefcaseBusiness size={19} />
              {job.type}
            </p>

            <p className="flex items-center gap-2">
              <Clock size={19} />
              Job opportunity
            </p>
          </div>

          <hr className="my-8 border-slate-200" />

          <h2 className="text-xl font-bold text-slate-900">
            Job Description
          </h2>

          <p className="text-slate-600 leading-relaxed mt-4 whitespace-pre-line">
            {job.description}
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8">
            Requirements
          </h2>

          {job.requirements.length > 0 ? (
            <ul className="list-disc pl-6 mt-4 space-y-3 text-slate-600">
              {job.requirements.map((requirement, index) => (
                <li key={index}>{requirement}</li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-600 mt-4">
              No additional requirements provided.
            </p>
          )}

          <Link
            to={`/jobs/${job.id}/apply`}
            className="inline-block mt-10 bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Apply for This Job
          </Link>
        </section>
      </div>
    </main>
  )
}

export default JobDetails
