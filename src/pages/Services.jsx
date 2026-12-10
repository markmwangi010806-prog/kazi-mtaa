
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  Wrench,
  Zap,
  Paintbrush,
  Monitor,
  GraduationCap,
  Car,
  Sparkles,
  Hammer,
  MapPin,
  ArrowRight,
  BriefcaseBusiness,
} from 'lucide-react'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase/config'

const sampleServices = [
  {
    id: 'sample-1',
    title: 'Plumbing Services',
    category: 'Home Services',
    description: 'Professional plumbing, pipe repairs and installations.',
    location: 'Nairobi',
    price: 'From KSh 1,500',
    icon: Wrench,
  },
  {
    id: 'sample-2',
    title: 'Electrical Services',
    category: 'Home Services',
    description: 'Electrical installations, repairs and maintenance.',
    location: 'Thika',
    price: 'From KSh 2,000',
    icon: Zap,
  },
  {
    id: 'sample-3',
    title: 'Graphic Design',
    category: 'Creative Services',
    description: 'Logos, posters, branding and social media designs.',
    location: 'Nairobi',
    price: 'From KSh 1,000',
    icon: Paintbrush,
  },
  {
    id: 'sample-4',
    title: 'Web Development',
    category: 'Technology',
    description: 'Professional websites and web application development.',
    location: 'Remote',
    price: 'From KSh 5,000',
    icon: Monitor,
  },
  {
    id: 'sample-5',
    title: 'Private Tutoring',
    category: 'Education',
    description: 'Personalized academic tutoring for students.',
    location: 'Kiambu',
    price: 'From KSh 500/hour',
    icon: GraduationCap,
  },
  {
    id: 'sample-6',
    title: 'Car Repair',
    category: 'Automotive',
    description: 'Vehicle servicing, diagnostics and mechanical repairs.',
    location: 'Nakuru',
    price: 'From KSh 2,500',
    icon: Car,
  },
  {
    id: 'sample-7',
    title: 'House Cleaning',
    category: 'Home Services',
    description: 'Reliable home and office cleaning services.',
    location: 'Mombasa',
    price: 'From KSh 1,000',
    icon: Sparkles,
  },
  {
    id: 'sample-8',
    title: 'Carpentry',
    category: 'Home Services',
    description: 'Furniture repairs, custom furniture and woodwork.',
    location: 'Eldoret',
    price: 'From KSh 2,000',
    icon: Hammer,
  },
]

const categories = [
  'All Services',
  'Home Services',
  'Creative Services',
  'Technology',
  'Education',
  'Automotive',
  'Other Services',
]

function getServiceIcon(category) {
  const icons = {
    'Home Services': Wrench,
    'Creative Services': Paintbrush,
    Technology: Monitor,
    Education: GraduationCap,
    Automotive: Car,
    'Other Services': BriefcaseBusiness,
  }

  return icons[category] || BriefcaseBusiness
}

function Services() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Services')
  const [location, setLocation] = useState('')
  const [providerServices, setProviderServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'services'),
      (snapshot) => {
        const registeredServices = snapshot.docs.map((document) => {
          const data = document.data()

          return {
            id: document.id,
            ...data,
            icon: getServiceIcon(data.category),
            price: `From KSh ${data.price}`,
          }
        })

        setProviderServices(registeredServices)
        setLoading(false)
        setError('')
      },
      (err) => {
        console.error('Could not load services:', err)
        setError('Could not load registered services.')
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  const allServices = [...providerServices, ...sampleServices]

  const filteredServices = allServices.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All Services' || service.category === category

    const matchesLocation =
      !location ||
      service.location.toLowerCase().includes(location.toLowerCase())

    return matchesSearch && matchesCategory && matchesLocation
  })

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-blue-400 font-semibold tracking-wider">
            KAZI-MTAA SERVICES
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Find Skilled Professionals Near You
          </h1>

          <p className="text-slate-300 mt-5 max-w-2xl mx-auto">
            Connect with service providers across Kenya.
            Find the right professional for your next project.
          </p>

          <div className="max-w-3xl mx-auto mt-10 bg-white rounded-xl p-3 flex flex-col md:flex-row gap-3">
            <div className="flex items-center flex-1 px-3">
              <Search className="text-slate-400" size={21} />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="What service do you need?"
                className="w-full px-3 py-3 text-slate-800 outline-none"
              />
            </div>

            <div className="flex items-center flex-1 px-3 border-t md:border-t-0 md:border-l border-slate-200">
              <MapPin className="text-slate-400" size={21} />
              <input
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Enter town or city"
                className="w-full px-3 py-3 text-slate-800 outline-none"
              />
            </div>

            <button
              onClick={() => {
                document.getElementById('service-results')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }}
              className="bg-blue-700 hover:bg-blue-800 text-white px-7 py-3 rounded-lg font-semibold"
            >
              Search
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-blue-700 font-semibold">
              EXPLORE PROFESSIONALS
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-2">
              Available Services
            </h2>

            <p className="text-slate-600 mt-2">
              Find the right skills for your needs.
            </p>
          </div>

          <Link
            to="/post-service"
            className="inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded-lg font-semibold"
          >
            Become a Provider
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4 mb-8">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold ${
                category === item
                  ? 'bg-blue-700 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-500'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {loading && (
          <p className="text-center text-slate-600 py-10">
            Loading services from Firebase...
          </p>
        )}

        {error && (
          <p className="bg-red-50 text-red-700 p-4 rounded-lg mb-6">
            {error}
          </p>
        )}

        {!loading && (
          <div
            id="service-results"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => {
                const Icon = service.icon

                return (
                  <Link
                    to={`/services/${service.id}`}
                    key={service.id}
                    className="block bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
                  >
                    <div className="bg-blue-50 text-blue-700 w-14 h-14 rounded-xl flex items-center justify-center">
                      <Icon size={28} />
                    </div>

                    <p className="text-xs text-blue-700 font-semibold mt-5">
                      {service.category}
                    </p>

                    <h3 className="text-lg font-bold text-slate-900 mt-2">
                      {service.title}
                    </h3>

                    <p className="text-sm text-slate-600 mt-3 min-h-12">
                      {service.description}
                    </p>

                    <div className="flex items-center gap-2 text-sm text-slate-500 mt-5">
                      <MapPin size={16} />
                      {service.location}
                    </div>

                    <div className="border-t border-slate-100 mt-5 pt-4">
                      <p className="font-bold text-slate-900">
                        {service.price}
                      </p>

                      {service.phone && (
                        <p className="text-sm text-slate-500 mt-2">
                          Contact: {service.phone}
                        </p>
                      )}
                    </div>

                    <p className="text-blue-700 text-sm font-semibold mt-5">
                      View Service Details →
                    </p>
                  </Link>
                )
              })
            ) : (
              <div className="col-span-full bg-white rounded-xl p-10 text-center">
                <Search size={35} className="mx-auto text-slate-400" />

                <h3 className="text-xl font-bold text-slate-900 mt-4">
                  No Services Found
                </h3>

                <p className="text-slate-600 mt-2">
                  Try another search term or location.
                </p>
              </div>
            )}
          </div>
        )}

        {!loading && (
          <p className="text-sm text-slate-500 mt-8 text-center">
            Showing {filteredServices.length} of {allServices.length} services
          </p>
        )}
      </section>
    </main>
  )
}

export default Services
