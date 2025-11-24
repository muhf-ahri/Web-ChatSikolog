import React, { useState, useEffect, useLayoutEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Home = () => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [psikiaterList, setPsikiaterList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch data psikiater dari database
  useEffect(() => {
    const fetchPsikiater = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:5000/api/psikiater");

        if (!response.ok) {
          throw new Error("Gagal mengambil data psikiater");
        }

        const data = await response.json();
        console.log("Data psikiater dari API:", data);

        // Ambil hanya 3 psikiater pertama untuk ditampilkan di home
        setPsikiaterList(data.slice(0, 3));
      } catch (err) {
        console.error("Error fetching psikiater:", err);
        setError("Gagal memuat data psikiater");
        // Fallback data jika API error
        setPsikiaterList([
          {
            id: 1,
            nama: "Dr. Sarah Wijaya, Sp.KJ",
            spesialisasi: "Depresi dan Anxiety",
            pengalaman: 8,
            biaya: 350000,
            rating: 4.8,
          },
          {
            id: 2,
            nama: "Dr. Budi Santoso, Sp.KJ",
            spesialisasi: "Trauma dan PTSD",
            pengalaman: 12,
            biaya: 400000,
            rating: 4.9,
          },
          {
            id: 3,
            nama: "Dr. Maya Sari, Sp.KJ",
            spesialisasi: "Gangguan Mood",
            pengalaman: 6,
            biaya: 300000,
            rating: 4.7,
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPsikiater();
  }, []);

  // Floating AI Chat Button
  const handleAIChatClick = () => {
    if (isAuthenticated) {
      navigate("/ai-chat");
    } else {
      navigate("/login");
    }
  };

  const handleKonsultasiClick = () => {
    if (isAuthenticated) {
      navigate("/konsultasi");
    } else {
      navigate("/login");
    }
  };

  const handleCariPsikiaterClick = () => {
    navigate("/psikiater");
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Scrollspy — detect active section
  useLayoutEffect(() => {
    const sections = ["home", "layanan", "psikiater", "ai-chat"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -80% 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibility = () => setIsVisible(true);
    const timer = setTimeout(handleVisibility, 100);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      title: "Psikiater Profesional",
      description:
        "Tim psikiater bersertifikat dengan pengalaman luas di bidang kesehatan mental.",
    },
    {
      title: "Konsultasi Online",
      description:
        "Akses layanan konsultasi dari mana saja dengan platform yang aman dan terpercaya.",
    },
    {
      title: "Privasi Terjamin",
      description:
        "Data pribadi dan sesi konsultasi Anda dilindungi dengan sistem keamanan terbaik.",
    },
    {
      title: "AI Assistant",
      description:
        "Dukungan emosional 24/7 melalui asisten AI yang empatik dan memahami.",
    },
    {
      title: "Jadwal Fleksibel",
      description:
        "Atur jadwal konsultasi sesuai waktu luang Anda dengan berbagai pilihan slot.",
    },
    {
      title: "Dukungan Penuh",
      description:
        "Tim support siap membantu Anda dalam setiap langkah perjalanan kesehatan mental.",
    },
  ];

  return (
    <div className="relative min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Kesehatan Mental
              <span className="block bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
                Prioritas Utama
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed px-4">
              Platform terpercaya untuk konsultasi psikiater profesional &
              dukungan AI 24/7 — aman, rahasia, dan penuh empati.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 px-4">
              <button
                onClick={handleCariPsikiaterClick}
                className="px-8 py-4 bg-white text-blue-700 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                Cari Psikiater
              </button>
              <button
                onClick={handleKonsultasiClick}
                className="px-8 py-4 border-2 border-white text-white rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-700 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                Mulai Konsultasi
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={() => scrollToSection("layanan")}
            className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all"
            aria-label="Scroll to services"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { number: "10K+", label: "Pengguna Aktif" },
              { number: "98%", label: "Tingkat Kepuasan" },
              { number: "50+", label: "Psikiater Profesional" },
              { number: "24/7", label: "Dukungan AI" },
            ].map((item, i) => (
              <div key={i} className="p-6">
                <div className="text-3xl md:text-4xl font-bold text-blue-800 mb-2">
                  {item.number}
                </div>
                <div className="text-gray-600">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="layanan" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Layanan Unggulan Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Solusi komprehensif untuk mendukung kesehatan mental Anda dengan
              pendekatan personal dan profesional.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-7 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-blue-50/50"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-5 text-white shadow-md">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Psikiater Section */}
      <section id="psikiater" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Tim Psikiater Profesional
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dokter spesialis kejiwaan berlisensi, berpengalaman, dan siap
              membantu Anda.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Memuat data psikiater...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <div className="text-red-500 mb-4">
                <svg
                  className="w-12 h-12 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <p className="text-gray-600">{error}</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {psikiaterList.map((psikiater) => (
                  <div
                    key={psikiater.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="p-6">
                      <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                          {psikiater.nama.charAt(0)}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-center text-gray-800 mb-1">
                        {psikiater.nama}
                      </h3>
                      <p className="text-gray-600 text-center text-sm mb-3">
                        {psikiater.spesialisasi}
                      </p>
                      <div className="flex justify-center items-center gap-3 mb-4">
                        <div className="flex items-center">
                          <svg
                            className="w-4 h-4 text-yellow-400 fill-current"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span className="text-gray-700 font-medium ml-1">
                            {psikiater.rating || "4.5"}
                          </span>
                        </div>
                        <span className="text-gray-500 text-sm">
                          • {psikiater.pengalaman} tahun
                        </span>
                      </div>
                      <p className="text-xl font-bold text-center text-gray-800 mb-4">
                        Rp{(psikiater.biaya || 300000).toLocaleString()}
                      </p>
                      <button
                        onClick={handleKonsultasiClick}
                        className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
                      >
                        Pilih Psikiater
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={handleCariPsikiaterClick}
                  className="px-8 py-3 bg-white border border-gray-300 text-gray-800 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Lihat Semua Psikiater
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* AI Chat Section */}
      <section
        id="ai-chat"
        className="py-20 bg-gradient-to-br from-blue-800 to-indigo-900 text-white"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                AI Assistant: Teman Bicara 24/7
              </h2>
              <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                Curhat tanpa takut dihakimi. AI kami dirancang oleh psikolog
                untuk memberikan respons yang empatik, valid, dan membantu
                menenangkan.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  "Respons instan, kapan saja",
                  "Privasi terenkripsi & anonim",
                  "Berbasis CBT & mindfulness",
                  "Gratis selamanya",
                  "Tersedia di web & mobile",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={handleAIChatClick}
                className="px-8 py-3 bg-white text-blue-700 font-bold rounded-xl shadow-lg hover:shadow-xl transition-transform transform hover:scale-105"
              >
                Mulai Chat Sekarang
              </button>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="w-72 h-72 bg-gradient-to-br from-blue-400/30 to-purple-500/30 backdrop-blur-lg rounded-3xl border border-white/20 flex items-center justify-center">
                  <div className="bg-white/10 rounded-2xl w-32 h-32 flex items-center justify-center">
                    <svg
                      className="w-16 h-16 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-4l-2 2H9z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full animate-ping"></div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Siap Memulai Perjalanan Kesehatan Mental Anda?
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Anda tidak sendiri. Kami siap menemani setiap langkah — dengan
            profesionalisme, kerahasiaan, dan empati.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={handleCariPsikiaterClick}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg transform hover:scale-105 transition"
            >
              Temui Psikiater
            </button>
            <button
              onClick={handleAIChatClick}
              className="px-8 py-4 bg-white border-2 border-gray-300 text-gray-800 font-bold rounded-xl hover:bg-gray-50 transform hover:scale-105 transition"
            >
              Coba AI Gratis
            </button>
          </div>
        </div>
      </section>

      {/* Floating AI Button */}
      <button
        onClick={handleAIChatClick}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center z-50 hover:scale-110 transition-transform"
        aria-label="Chat with AI Assistant"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-4l-2 2H9z"
          />
        </svg>
      </button>
    </div>
  );
};

export default Home;
