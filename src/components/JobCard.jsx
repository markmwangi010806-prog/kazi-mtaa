
import { Link } from 'react-router-dom'
import { MapPin, Clock, BriefcaseBusiness } from 'lucide-react'

function JobCard({ id, title, company, location, salary, type }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition">
      <div className="flex items-start justify-between">
        <div className="bg-blue-50 text-blue-700 p-3 rounded-lg">
          <BriefcaseBusiness size={24} />
        </div>

        <span className="bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
          {type}
        </span>
      </div>

      <h3 className="text-xl font-bold text-slate-900 mt-5">
        {title}
      </h3>

      <p className="text-slate-600 mt-1">{company}</p>

      <div className="flex items-center gap-2 text-slate-500 text-sm mt-5">
        <MapPin size={16} />
        {location}
      </div>

      <div className="flex items-center gap-2 text-slate-500 text-sm mt-2">
        <Clock size={16} />
        {type} opportunity
      </div>

      <div className="border-t border-slate-100 mt-5 pt-4 flex items-center justify-between">
        <span className="font-bold text-blue-700">{salary}</span>

        <Link
          to={`/jobs/${id}`}
          className="text-blue-700 font-semibold hover:text-blue-900"
        >
          View Details →
        </Link>
      </div>
    </div>
  )
}

export default JobCard
