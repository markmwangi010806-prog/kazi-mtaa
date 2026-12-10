
import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import {
  Menu,
  X,
  BriefcaseBusiness,
  LogOut,
} from 'lucide-react'
import { auth } from '../firebase/config'

function Navbar() {
  const [user, setUser] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })

    return () => unsubscribe()
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  async function handleLogout() {
    try {
      await signOut(auth)
      setMenuOpen(false)
      navigate('/login')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  const linkClass = (path) =>
    `block py-2 font-medium transition ${
      location.pathname === path
        ? 'text-blue-700'
        : 'text-slate-700 hover:text-blue-700'
    }`

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 w-full">
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <div className="bg-blue-700 text-white p-2 rounded-lg shrink-0">
            <BriefcaseBusiness size={22} />
          </div>

          <span className="text-xl sm:text-2xl font-bold text-slate-900 whitespace-nowrap">
            Kazi<span className="text-blue-700">-Mtaa</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-blue-700">Home</Link>
          <Link to="/jobs" className="hover:text-blue-700">Find Jobs</Link>

          {user && (
            <Link to="/dashboard" className="hover:text-blue-700">
              Dashboard
            </Link>
          )}

          <Link to="/services" className="hover:text-blue-700">Services</Link>
          <Link to="/post-job" className="hover:text-blue-700">Post a Job</Link>
        </div>

        {/* DESKTOP ACCOUNT ACTIONS */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm font-medium text-slate-700 max-w-40 truncate">
                Hello, {user.displayName || user.email}
              </span>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg"
              >
                <LogOut size={17} />
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-blue-700"
              >
                Log In
              </Link>

              <Link
                to="/register"
                className="px-5 py-2.5 bg-blue-700 text-white rounded-lg text-sm font-semibold hover:bg-blue-800"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden shrink-0 p-2 text-slate-700 hover:bg-slate-100 rounded-lg"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 sm:px-6 py-4 shadow-lg">
          <div className="max-w-7xl mx-auto space-y-2">

            <Link to="/" className={linkClass('/')}>
              Home
            </Link>

            <Link to="/jobs" className={linkClass('/jobs')}>
              Find Jobs
            </Link>

            {user && (
              <Link to="/dashboard" className={linkClass('/dashboard')}>
                Dashboard
              </Link>
            )}

            <Link to="/services" className={linkClass('/services')}>
              Services
            </Link>

            <Link to="/post-job" className={linkClass('/post-job')}>
              Post a Job
            </Link>

            <div className="border-t border-slate-200 pt-4 mt-3">
              {user ? (
                <div className="space-y-3">
                  <p className="text-sm text-slate-500 break-all">
                    Signed in as {user.displayName || user.email}
                  </p>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 text-red-600 font-semibold py-2"
                  >
                    <LogOut size={18} />
                    Log Out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    to="/login"
                    className="block text-center border border-slate-300 text-slate-700 font-semibold py-3 rounded-lg"
                  >
                    Log In
                  </Link>

                  <Link
                    to="/register"
                    className="block text-center bg-blue-700 text-white font-semibold py-3 rounded-lg hover:bg-blue-800"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
