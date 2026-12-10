
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import {
  BriefcaseBusiness,
  MapPin,
  Phone,
  MessageCircle,
  ArrowLeft,
  Copy,
} from "lucide-react";
import { db } from "../Firebase/config";

const sampleServices = [
  {
    id: "sample-1",
    title: "Plumbing Services",
    category: "Home Services",
    description: "Professional plumbing, pipe repairs and installations.",
    location: "Nairobi",
    price: "1,500",
    phone: "0712345678",
  },
  {
    id: "sample-2",
    title: "Electrical Services",
    category: "Home Services",
    description: "Electrical installations, repairs and maintenance.",
    location: "Thika",
    price: "2,000",
    phone: "0712345678",
  },
  {
    id: "sample-3",
    title: "Graphic Design",
    category: "Creative Services",
    description: "Logos, posters, branding and social media designs.",
    location: "Nairobi",
    price: "1,000",
    phone: "0712345678",
  },
  {
    id: "sample-4",
    title: "Web Development",
    category: "Technology",
    description: "Professional websites and web application development.",
    location: "Remote",
    price: "5,000",
    phone: "0712345678",
  },
  {
    id: "sample-5",
    title: "Private Tutoring",
    category: "Education",
    description: "Personalized academic tutoring for students.",
    location: "Kiambu",
    price: "500/hour",
    phone: "0712345678",
  },
  {
    id: "sample-6",
    title: "Car Repair",
    category: "Automotive",
    description: "Vehicle servicing, diagnostics and mechanical repairs.",
    location: "Nakuru",
    price: "2,500",
    phone: "0712345678",
  },
  {
    id: "sample-7",
    title: "House Cleaning",
    category: "Home Services",
    description: "Reliable home and office cleaning services.",
    location: "Mombasa",
    price: "1,000",
    phone: "0712345678",
  },
  {
    id: "sample-8",
    title: "Carpentry",
    category: "Home Services",
    description: "Furniture repairs, custom furniture and woodwork.",
    location: "Eldoret",
    price: "2,000",
    phone: "0712345678",
  },
];

function ServiceDetails() {
  const { id } = useParams();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadService() {
      try {
        const sampleService = sampleServices.find((item) => item.id === id);

        if (sampleService) {
          setService(sampleService);
          setLoading(false);
          return;
        }

        const serviceRef = doc(db, "services", id);
        const serviceSnapshot = await getDoc(serviceRef);

        if (serviceSnapshot.exists()) {
          setService({
            id: serviceSnapshot.id,
            ...serviceSnapshot.data(),
          });
        } else {
          setError("Service not found.");
        }
      } catch (err) {
        console.error("Service loading failed:", err);
        setError("Could not load this service.");
      } finally {
        setLoading(false);
      }
    }

    loadService();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading service details...</p>
      </main>
    );
  }

  if (error || !service) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          {error || "Service not found"}
        </h1>
        <Link
          to="/services"
          className="text-blue-700 font-semibold mt-5 inline-block"
        >
          Return to Services
        </Link>
      </main>
    );
  }

  const whatsappNumber = service.phone.replace(/\D/g, "");
  const formattedNumber = whatsappNumber.startsWith("0")
    ? `254${whatsappNumber.slice(1)}`
    : whatsappNumber;

  const whatsappMessage = encodeURIComponent(
    `Hello, I found your ${service.title} listing on Kazi-Mtaa. I would like to know more about your service.`,
  );

  async function copyPhoneNumber() {
    try {
      await navigator.clipboard.writeText(service.phone);
      alert("Phone number copied: " + service.phone);
    } catch (err) {
      console.error("Could not copy phone number:", err);
      alert("Copy failed. Please select and copy the phone number manually.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-14">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-blue-700 font-semibold mb-8"
        >
          <ArrowLeft size={18} />
          Back to Services
        </Link>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-slate-900 text-white p-10 md:p-14">
            <div className="bg-blue-700 w-16 h-16 rounded-xl flex items-center justify-center">
              <BriefcaseBusiness size={32} />
            </div>

            <p className="text-blue-300 font-semibold mt-6">
              {service.category}
            </p>

            <h1 className="text-3xl md:text-4xl font-bold mt-3">
              {service.title}
            </h1>

            <p className="text-slate-300 mt-4">
              Professional services listed on Kazi-Mtaa.
            </p>
          </div>

          <div className="p-8 md:p-12">
            <h2 className="text-xl font-bold text-slate-900">
              About This Service
            </h2>

            <p className="text-slate-600 mt-4 leading-7">
              {service.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              <div className="bg-slate-50 rounded-xl p-5">
                <MapPin className="text-blue-700" size={23} />
                <p className="text-sm text-slate-500 mt-3">Location</p>
                <p className="font-bold text-slate-900 mt-1">
                  {service.location}
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl p-5">
                <BriefcaseBusiness className="text-blue-700" size={23} />
                <p className="text-sm text-slate-500 mt-3">Starting Price</p>
                <p className="font-bold text-slate-900 mt-1">
                  KSh {service.price}
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl p-5 sm:col-span-2">
                <Phone className="text-blue-700" size={23} />
                <p className="text-sm text-slate-500 mt-3">Provider Contact</p>
                <p className="font-bold text-slate-900 mt-1">{service.phone}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <a
                href={`https://wa.me/${formattedNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-lg"
              >
                <MessageCircle size={20} />
                Contact on WhatsApp
              </a>

              <button
                type="button"
                onClick={copyPhoneNumber}
                className="flex-1 flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-4 rounded-lg"
              >
                <Copy size={20} />
                Copy Phone Number
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ServiceDetails;
