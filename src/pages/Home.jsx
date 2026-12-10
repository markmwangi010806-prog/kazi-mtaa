
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Search, MapPin, BriefcaseBusiness, ArrowRight } from 'lucide-react'
import JobCard from '../components/JobCard'

const featuredJobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'Tech Solutions Kenya',
    location: 'Nairobi',
    salary: 'KSh 45,000/month',
    type: 'Full-time',
  },
  {
    id: 2,
    title: 'Customer Support Agent',
    company: 'Digital Connect Ltd',
    location: 'Thika',
    salary: 'KSh 30,000/month',
    type: 'Full-time',
  },
  {
    id: 3,
    title: 'Graphic Designer',
    company: 'Creative Hub Kenya',
    location: 'Remote',
    salary: 'KSh 35,000/month',
    type: 'Remote',
  },
]

function Home() {
  const navigate = useNavigate()

  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')

  function handleSearch(event) {
    event.preventDefault()

    const searchParams = new URLSearchParams()

    if (keyword.trim()) {
      searchParams.set('search', keyword.trim())
    }

    if (location.trim()) {
      searchParams.set('location', location.trim())
    }

    navigate(`/jobs?${searchParams.toString()}`)
  }

  return (
    <main>
      <section className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-400 font-semibold mb-4">
              OPPORTUNITIES AROUND YOU
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Find work.
              <span className="text-blue-400"> Grow your future.</span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              Discover jobs, connect with skilled professionals, and find
              local services across Kenya — all in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/jobs"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold flex items-center gap-2"
              >
                Explore Jobs <ArrowRight size={18} />
              </Link>

              <Link
                to="/services"
                className="border border-slate-500 hover:bg-slate-800 px-6 py-3 rounded-lg font-semibold"
              >
                Find Services
              </Link>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-600 p-3 rounded-xl">
                <BriefcaseBusiness size={28} />
              </div>

              <div>
                <h2 className="text-xl font-bold">Your next opportunity</h2>
                <p className="text-slate-400 text-sm">Start your search today</p>
              </div>
            </div>

            <form onSubmit={handleSearch} className="space-y-4">
              <div className="bg-white rounded-lg flex items-center gap-3 px-4 py-3">
                <Search className="text-slate-500" size={20} />
                <input
                  type="text"
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="Job title or keyword"
                  className="w-full text-slate-900 outline-none"
                />
              </div>

              <div className="bg-white rounded-lg flex items-center gap-3 px-4 py-3">
                <MapPin className="text-slate-500" size={20} />
                <input
                  type="text"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="Location (e.g. Nairobi)"
                  className="w-full text-slate-900 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold"
              >
                Search Opportunities
              </button>
            </form>

            <p className="text-slate-400 text-sm mt-5 text-center">
              Jobs and services from across Kenya
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-blue-700 font-semibold text-sm">
                FIND YOUR NEXT ROLE
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mt-2">
                Featured Jobs
              </h2>
            </div>

            <Link
              to="/jobs"
              className="hidden sm:flex items-center gap-2 text-blue-700 font-semibold"
            >
              View all jobs <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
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
        </div>
      </section>
    </main>
  )
}

export default Home
