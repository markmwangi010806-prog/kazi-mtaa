
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase/config'
import JobCard from '../components/JobCard'

const sampleJobs = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'Tech Solutions Kenya',
    location: 'Nairobi',
    salary: 'KSh 45,000/month',
    type: 'Full-time',
  },
  {
    id: '2',
    title: 'Customer Support Agent',
    company: 'Digital Connect Ltd',
    location: 'Thika',
    salary: 'KSh 30,000/month',
    type: 'Full-time',
  },
  {
    id: '3',
    title: 'Graphic Designer',
    company: 'Creative Hub Kenya',
    location: 'Remote',
    salary: 'KSh 35,000/month',
    type: 'Remote',
  },
  {
    id: '4',
    title: 'Data Entry Assistant',
    company: 'Kenya Business Group',
    location: 'Nairobi',
    salary: 'KSh 25,000/month',
    type: 'Part-time',
  },
  {
    id: '5',
    title: 'Sales Representative',
    company: 'Smart Retail Kenya',
    location: 'Thika',
    salary: 'KSh 28,000/month',
    type: 'Full-time',
  },
  {
    id: '6',
    title: 'Virtual Assistant',
    company: 'Remote Work Africa',
    location: 'Remote',
    salary: 'KSh 40,000/month',
    type: 'Remote',
  },
]

function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [location, setLocation] = useState(searchParams.get('location') || '')
  const [postedJobs, setPostedJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'jobs'),
      (snapshot) => {
        const firebaseJobs = snapshot.docs.map((document) => {
          const data = document.data()

          return {
            id: document.id,
            ...data,
            salary: data.salary.toLowerCase().includes('ksh')
              ? data.salary
              : `KSh ${data.salary}`,
          }
        })

        setPostedJobs(firebaseJobs)
        setLoading(false)
        setError('')
      },
      (err) => {
        console.error('Could not load jobs:', err)
        setError('Could not load jobs. Please refresh the page.')
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  const allJobs = [...postedJobs, ...sampleJobs]

  const filteredJobs = allJobs.filter((job) => {
    const matchesSearch =
      `${job.title} ${job.company}`
        .toLowerCase()
        .includes(search.toLowerCase())

    const matchesLocation =
      job.location.toLowerCase().includes(location.toLowerCase())

    return matchesSearch && matchesLocation
  })

  function handleSearch(event) {
    event.preventDefault()

    const params = {}

    if (search.trim()) params.search = search.trim()
    if (location.trim()) params.location = location.trim()

    setSearchParams(params)
  }

  return (
    <main className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-blue-700 font-semibold">JOB MARKETPLACE</p>

          <h1 className="text-4xl font-bold text-slate-900 mt-3">
            Find Your Next Job
          </h1>

          <p className="text-slate-600 mt-4">
            Discover opportunities from employers across Kenya.
          </p>
        </div>

        <form onSubmit={handleSearch} className="max-w-3xl mx-auto mb-12">
          <div className="grid md:grid-cols-2 gap-3">
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Job title or company..."
              className="bg-white border border-slate-200 rounded-lg px-5 py-4 outline-none focus:border-blue-600"
            />

            <input
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Location (e.g. Nairobi)"
              className="bg-white border border-slate-200 rounded-lg px-5 py-4 outline-none focus:border-blue-600"
            />
          </div>

          <button
            type="submit"
            className="mt-3 w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
          >
            <Search size={19} />
            Search Jobs
          </button>
        </form>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">
            Available Opportunities
          </h2>

          <span className="text-sm text-slate-500">
            {filteredJobs.length} jobs found
          </span>
        </div>

        {loading ? (
          <p className="text-center text-slate-500 py-12">
            Loading jobs...
          </p>
        ) : error ? (
          <div className="bg-red-50 text-red-700 rounded-xl p-6 text-center">
            {error}
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                id={job.id}
                title={job.title}
                company={job.company}
                location={job.location}
                salary={job.salary}
                type={job.type}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center">
            <h3 className="text-xl font-bold text-slate-800">
              No jobs found
            </h3>

            <p className="text-slate-500 mt-2">
              Try another job title or location.
            </p>
          </div>
        )}

      </div>
    </main>
  )
}

export default Jobs
