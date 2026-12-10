
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth, db } from '../Firebase/config'
import {
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore'
import { BriefcaseBusiness, MapPin, Phone } from 'lucide-react'

function PostService() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    category: 'Home Services',
    description: '',
    location: '',
    price: '',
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

    if (formData.description.trim().length < 15) {
      setError('Please provide a description of at least 15 characters.')
      return
    }

    try {
      setLoading(true)

      await addDoc(collection(db, 'services'), {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        location: formData.location.trim(),
        price: formData.price.trim(),
        phone: formData.phone.trim(),
        providerId: user.uid,
        providerEmail: user.email,
        createdAt: serverTimestamp(),
      })

      navigate('/services')
    } catch (err) {
      console.error('Service submission failed:', err)
      setError('Could not submit your service. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-14">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="bg-blue-100 text-blue-700 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
            <BriefcaseBusiness size={30} />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-5">
            Register Your Service
          </h1>

          <p className="text-slate-600 mt-3">
            Showcase your skills and connect with customers across Kenya.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-10 space-y-6"
        >
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Service Name
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Professional Plumbing"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Service Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Home Services</option>
              <option>Creative Services</option>
              <option>Technology</option>
              <option>Education</option>
              <option>Automotive</option>
              <option>Other Services</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Service Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your skills and the services you provide..."
              rows={5}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Location
            </label>
            <div className="flex items-center border border-slate-300 rounded-lg px-4">
              <MapPin size={19} className="text-slate-400" />
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Thika, Nairobi, Mombasa"
                required
                className="w-full px-3 py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Starting Price (KSh)
            </label>
            <input
              name="price"
              type="number"
              min="0"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g. 1500"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Contact Phone Number
            </label>
            <div className="flex items-center border border-slate-300 rounded-lg px-4">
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
            <p className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white font-semibold py-3.5 rounded-lg"
          >
            {loading ? 'Submitting...' : 'Register My Service'}
          </button>
        </form>
      </div>
    </main>
  )
}

export default PostService
