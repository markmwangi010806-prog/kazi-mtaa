
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  onSnapshot,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Wrench,
  Phone,
  Mail,
  User,
} from "lucide-react";
import { auth, db } from "../Firebase/config";

function Dashboard() {
  const [user, setUser] = useState(null);

  const [applications, setApplications] = useState([]);
  const [receivedApplications, setReceivedApplications] = useState([]);
  const [services, setServices] = useState([]);

  const [applicationsLoading, setApplicationsLoading] = useState(true);
  const [receivedLoading, setReceivedLoading] = useState(true);
  const [servicesLoading, setServicesLoading] = useState(true);

  const [applicationError, setApplicationError] = useState("");
  const [receivedError, setReceivedError] = useState("");
  const [serviceError, setServiceError] = useState("");

  useEffect(() => {
    let unsubscribeApplications = null;
    let unsubscribeReceivedApplications = null;
    let unsubscribeServices = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (unsubscribeApplications) {
        unsubscribeApplications();
        unsubscribeApplications = null;
      }

      if (unsubscribeReceivedApplications) {
        unsubscribeReceivedApplications();
        unsubscribeReceivedApplications = null;
      }

      if (unsubscribeServices) {
        unsubscribeServices();
        unsubscribeServices = null;
      }

      if (!currentUser) {
        setApplications([]);
        setReceivedApplications([]);
        setServices([]);

        setApplicationsLoading(false);
        setReceivedLoading(false);
        setServicesLoading(false);
        return;
      }

      setApplicationsLoading(true);
      setReceivedLoading(true);
      setServicesLoading(true);

      setApplicationError("");
      setReceivedError("");
      setServiceError("");

      // MY SUBMITTED JOB APPLICATIONS
      const applicationsQuery = query(
        collection(db, "applications"),
        where("userId", "==", currentUser.uid),
        orderBy("createdAt", "desc"),
      );

      unsubscribeApplications = onSnapshot(
        applicationsQuery,
        (snapshot) => {
          setApplications(
            snapshot.docs.map((document) => ({
              id: document.id,
              ...document.data(),
            })),
          );

          setApplicationsLoading(false);
          setApplicationError("");
        },
        (err) => {
          console.error("Applications loading error:", err);
          setApplicationError("Could not load your applications.");
          setApplicationsLoading(false);
        },
      );

      // APPLICATIONS RECEIVED FOR MY JOBS
      const receivedQuery = query(
        collection(db, "applications"),
        where("employerId", "==", currentUser.uid),
        orderBy("createdAt", "desc"),
      );

      unsubscribeReceivedApplications = onSnapshot(
        receivedQuery,
        (snapshot) => {
          setReceivedApplications(
            snapshot.docs.map((document) => ({
              id: document.id,
              ...document.data(),
            })),
          );

          setReceivedLoading(false);
          setReceivedError("");
        },
        (err) => {
          console.error("Received applications loading error:", err);
          setReceivedError("Could not load applications received.");
          setReceivedLoading(false);
        },
      );

      // MY REGISTERED SERVICES
      const servicesQuery = query(
        collection(db, "services"),
        where("providerId", "==", currentUser.uid),
      );

      unsubscribeServices = onSnapshot(
        servicesQuery,
        (snapshot) => {
          const userServices = snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data(),
          }));

          userServices.sort((a, b) => {
            const dateA = a.createdAt?.toMillis?.() || 0;
            const dateB = b.createdAt?.toMillis?.() || 0;
            return dateB - dateA;
          });

          setServices(userServices);
          setServicesLoading(false);
          setServiceError("");
        },
        (err) => {
          console.error("Services loading error:", err);
          setServiceError("Could not load your registered services.");
          setServicesLoading(false);
        },
      );
    });

    return () => {
      unsubscribeAuth();

      if (unsubscribeApplications) {
        unsubscribeApplications();
      }

      if (unsubscribeReceivedApplications) {
        unsubscribeReceivedApplications();
      }

      if (unsubscribeServices) {
        unsubscribeServices();
      }
    };
  }, []);

  if (!user && !applicationsLoading && !receivedLoading && !servicesLoading) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <div className="bg-white p-8 rounded-xl shadow-sm text-center max-w-md">
          <h1 className="text-2xl font-bold text-slate-900">
            Login Required
          </h1>

          <p className="text-slate-600 mt-3">
            Please log in to view your dashboard.
          </p>

          <Link
            to="/login"
            className="inline-block mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Log In
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-slate-50 py-8 sm:py-12 px-3 sm:px-6">
      <div className="w-full max-w-6xl mx-auto min-w-0">

        {/* DASHBOARD HEADER */}
        <div className="mb-10">
          <p className="text-blue-700 font-semibold">MY ACCOUNT</p>

          <h1 className="text-3xl font-bold text-slate-900 mt-2">
            Welcome, {user?.displayName || "Member"}
          </h1>

          <p className="text-slate-600 mt-2">
            Manage your job applications and registered services.
          </p>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3">
              <BriefcaseBusiness className="text-blue-700" size={24} />
              <p className="text-slate-600 font-medium">
                My Applications
              </p>
            </div>

            <p className="text-3xl font-bold text-slate-900 mt-4">
              {applicationsLoading ? "..." : applications.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3">
              <User className="text-purple-700" size={24} />
              <p className="text-slate-600 font-medium">
                Applications Received
              </p>
            </div>

            <p className="text-3xl font-bold text-slate-900 mt-4">
              {receivedLoading ? "..." : receivedApplications.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3">
              <Wrench className="text-green-700" size={24} />
              <p className="text-slate-600 font-medium">
                Registered Services
              </p>
            </div>

            <p className="text-3xl font-bold text-slate-900 mt-4">
              {servicesLoading ? "..." : services.length}
            </p>
          </div>
        </div>

        {/* APPLICATIONS RECEIVED */}
        <section className="mb-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Applications Received
            </h2>

            <Link
              to="/post-job"
              className="text-blue-700 font-semibold hover:underline"
            >
              Post Another Job
            </Link>
          </div>

          {receivedLoading ? (
            <div className="bg-white rounded-xl p-10 text-center">
              <p className="text-slate-600">
                Loading applications received...
              </p>
            </div>
          ) : receivedError ? (
            <div className="bg-red-50 text-red-700 p-5 rounded-xl">
              {receivedError}
            </div>
          ) : receivedApplications.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <User size={40} className="mx-auto text-slate-400" />

              <h3 className="text-xl font-bold text-slate-900 mt-4">
                No Applications Received Yet
              </h3>

              <p className="text-slate-600 mt-2">
                Applications submitted for your posted jobs will appear here.
              </p>

              <Link
                to="/post-job"
                className="inline-block mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
              >
                Post a Job
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {receivedApplications.map((application) => (
                <div
                  key={application.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {application.jobTitle || "Job Application"}
                      </h3>

                      <p className="text-slate-600 mt-1">
                        {application.company || "Company"}
                      </p>
                    </div>

                    <span className="inline-flex bg-yellow-50 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">
                      {application.status || "Pending"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 text-sm text-slate-600">

                    <div className="flex items-center gap-2">
                      <User size={17} className="text-blue-700" />
                      {application.applicantName || "Name unavailable"}
                    </div>

                    <div className="flex items-center gap-2">
                      <Mail size={17} className="text-blue-700" />
                      {application.email || "Email unavailable"}
                    </div>

                    <div className="flex items-center gap-2">
                      <Phone size={17} className="text-blue-700" />
                      {application.phone || "Phone unavailable"}
                    </div>

                    <div className="flex items-center gap-2">
                      <CalendarDays size={17} className="text-blue-700" />
                      {application.createdAt?.toDate
                        ? application.createdAt.toDate().toLocaleDateString()
                        : "Date unavailable"}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <p className="text-sm font-semibold text-slate-700">
                      Applicant's Cover Message
                    </p>

                    <p className="text-slate-600 mt-2 whitespace-pre-wrap">
                      {application.message || "No cover message provided."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* MY APPLICATIONS */}
        <section className="mb-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              My Applications
            </h2>

            <Link
              to="/jobs"
              className="text-blue-700 font-semibold hover:underline"
            >
              Find More Jobs
            </Link>
          </div>

          {applicationsLoading ? (
            <div className="bg-white rounded-xl p-10 text-center">
              <p className="text-slate-600">
                Loading your applications...
              </p>
            </div>
          ) : applicationError ? (
            <div className="bg-red-50 text-red-700 p-5 rounded-xl">
              {applicationError}
            </div>
          ) : applications.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <BriefcaseBusiness
                size={40}
                className="mx-auto text-slate-400"
              />

              <h3 className="text-xl font-bold text-slate-900 mt-4">
                No Applications Yet
              </h3>

              <p className="text-slate-600 mt-2">
                Your submitted job applications will appear here.
              </p>

              <Link
                to="/jobs"
                className="inline-block mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
              >
                Browse Jobs
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {applications.map((application) => (
                <div
                  key={application.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {application.jobTitle}
                      </h3>

                      <p className="text-slate-600 mt-1">
                        {application.company}
                      </p>

                      <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-500">
                        <span className="flex items-center gap-2">
                          <Phone size={16} />
                          {application.phone}
                        </span>

                        <span className="flex items-center gap-2">
                          <CalendarDays size={16} />
                          {application.createdAt?.toDate
                            ? application.createdAt.toDate().toLocaleDateString()
                            : "Date unavailable"}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                      Submitted
                    </span>
                  </div>

                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <p className="text-sm font-semibold text-slate-700">
                      Your Cover Message
                    </p>

                    <p className="text-slate-600 mt-2">
                      {application.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* MY REGISTERED SERVICES */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              My Registered Services
            </h2>

            <Link
              to="/post-service"
              className="text-blue-700 font-semibold hover:underline"
            >
              Register Another Service
            </Link>
          </div>

          {servicesLoading ? (
            <div className="bg-white rounded-xl p-10 text-center">
              <p className="text-slate-600">
                Loading your services...
              </p>
            </div>
          ) : serviceError ? (
            <div className="bg-red-50 text-red-700 p-5 rounded-xl">
              {serviceError}
            </div>
          ) : services.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <Wrench size={40} className="mx-auto text-slate-400" />

              <h3 className="text-xl font-bold text-slate-900 mt-4">
                No Services Registered
              </h3>

              <p className="text-slate-600 mt-2">
                Your registered services will appear here.
              </p>

              <Link
                to="/post-service"
                className="inline-block mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
              >
                Register a Service
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 text-green-700 p-3 rounded-xl">
                      <Wrench size={24} />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900">
                        {service.title}
                      </h3>

                      <p className="text-sm text-blue-700 font-medium mt-1">
                        {service.category}
                      </p>
                    </div>
                  </div>

                  <p className="text-slate-600 mt-4">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-4 mt-5 text-sm text-slate-500">
                    <span className="flex items-center gap-2">
                      <MapPin size={16} />
                      {service.location}
                    </span>

                    <span className="flex items-center gap-2">
                      <Phone size={16} />
                      {service.phone}
                    </span>
                  </div>

                  <p className="font-bold text-slate-900 mt-4">
                    Starting from KSh {service.price}
                  </p>

                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <Link
                      to={`/services/${service.id}`}
                      className="text-blue-700 font-semibold hover:underline"
                    >
                      View Service Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}

export default Dashboard;
