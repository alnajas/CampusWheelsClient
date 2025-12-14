import React, { useEffect, useState, useContext } from 'react';
import { FaSearch, FaClock, FaRupeeSign, FaLeaf, FaBiking, FaCarSide } from "react-icons/fa";
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import AOS from "aos";
import "aos/dist/aos.css";
import LiquidEther from './LiquidEther';
import Chatapp from '../components/Chatapp';
import ChatWindow from '../components/ChatWindow';
import { searchContext } from '../../contextShareAPI/ContextShare';
import "../../styles/theme.css";
import ThemeToggle from '../../components/ThemeToggle';

function HomePage() {
  const [open, setOpen] = useState(false);
  const [token, setToken] = useState("");
  const { searchKey, setSearchKey } = useContext(searchContext);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);

  useEffect(() => {
    setToken(sessionStorage.getItem("token"));
  }, []);

  const handleSearch = () => {
    if (!searchKey) {
      alert("Please fill the form");
    } else if (!token) {
      alert("Please Login");
      navigate("/login");
    } else {
      navigate("/vehicles");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-base text-base">
      <Header />

      <div className="flex-grow w-full">
        <div className="fixed inset-0 -z-10 h-full w-full">
          <LiquidEther
            colors={[ '#9a999fff', '#6c6a6cff', '#689988ff']}
            mouseForce={20}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={false}
            autoDemo={true}
            autoSpeed={0.5}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
          />
        </div>

        <section className="max-w-6xl mx-auto px-6 lg:px-10 pt-12 pb-16 flex flex-col md:flex-row items-center gap-12">
          
          <div data-aos="fade-up" className="md:w-1/2 space-y-8 text-center md:text-left">
            <span
              className="inline-block px-4 py-1 rounded-full text-sm font-semibold shadow-sm"
              style={{ background: "var(--primary-light)", color: "var(--primary)" }}
            >
              Smart, eco-friendly campus mobility
            </span>

            <ThemeToggle />

            <h1
              data-aos="fade-up"
              className="text-4xl md:text-5xl font-extrabold leading-tight"
              style={{ color: "var(--secondary)" }}
            >
              Find Your Perfect{" "}
              <span style={{ color: "var(--primary)" }}>Campus Wheels</span>
            </h1>

            <p
              data-aos="fade-up"
              className="text-lg leading-relaxed max-w-lg mx-auto md:mx-0"
              style={{ color: "var(--text-muted)" }}
            >
              Campus Wheels gives students, faculty, and staff instant access to scooters, cycles, and vehicles by the hour—so you always arrive on time, without the stress.
            </p>

     
            <div data-aos="fade-up" className="grid grid-cols-3 gap-3 text-sm">
              {["500+", "5 min", "24/7"].map((v, i) => (
                <div
                  key={i}
                  className="rounded-xl shadow p-3"
                  style={{ background: "var(--white-glass)" }}
                >
                  <p className="font-bold" style={{ color: "var(--secondary)" }}>{v}</p>
                  <p style={{ color: "var(--text-muted)" }}>
                    {["Rides completed", "Average pickup", "On-campus access"][i]}
                  </p>
                </div>
              ))}
            </div>

   
            <form
              data-aos="fade-up"
              className="flex items-center rounded-full shadow-lg px-5 py-3 gap-3 max-w-md mx-auto md:mx-0 mt-4"
              style={{ background: "var(--bg-card)" }}
            >
              <FaSearch style={{ color: "var(--primary)" }} className="h-6 w-6" />

              <input
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                type="text"
                placeholder="Search scooters, cycles, or cars..."
                className="flex-grow bg-transparent px-3 py-2 focus:outline-none border-none"
                style={{ color: "var(--text)" }}
              />

              <button
                onClick={handleSearch}
                className="px-6 py-2 text-white rounded-full font-semibold transition"
                style={{ background: "var(--primary)", }}
              >
                Search
              </button>
            </form>
          </div>

          <div data-aos="fade-up" className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-3 blur-2xl rounded-full" style={{ background: "var(--glow-teal)" }} />
              <img
                src="https://static.vecteezy.com/system/resources/previews/017/583/764/original/sustainability-illustration-green-energy-and-eco-friendly-transportation-illustration-girl-riding-a-bike-vector.jpg"
                alt="Rental campus illustration"
                className="relative rounded-2xl shadow-2xl w-full max-w-md object-contain"
              />
            </div>
          </div>
        </section>

 
        <section className="max-w-6xl mx-auto px-6 lg:px-10 pb-16">
          <div data-aos="fade-up" className="text-center mb-10">
            <h2 className="text-3xl font-extrabold" style={{ color: "var(--secondary)" }}>
              How Campus Wheels Works
            </h2>
            <p style={{ color: "var(--text-muted)" }}>Book in three simple steps and get moving in minutes.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[1, 2, 3].map((n, i) => (
              <div
                key={i}
                data-aos="fade-up"
                className="rounded-xl shadow-md p-6 text-center hover:shadow-xl transition"
                style={{ background: "var(--bg-card)", color: "var(--text)" }}
              >
                <div
                  className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full font-bold"
                  style={{ background: "var(--primary-light)", color: "var(--primary)" }}
                >
                  {n}
                </div>

                <h3 className="font-semibold" style={{ color: "var(--secondary)" }}>
                  {["Choose your ride", "Book by the hour", "Ride & return"][i]}
                </h3>

                <p style={{ color: "var(--text-muted)" }}>
                  {[
                    "Browse available scooters, cycles, and cars based on location, price, and timing.",
                    "Reserve for the exact time you need with transparent hourly pricing.",
                    "Pick up from the nearest hub, enjoy your ride, and drop it back when done.",
                  ][i]}
                </p>
              </div>
            ))}
          </div>
        </section>

     
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div data-aos="fade-up" className="text-center mb-10">
            <h2 className="text-3xl font-extrabold" style={{ color: "var(--primary-dark)" }}>
              Our Top Campus Rides
            </h2>
            <p style={{ color: "var(--primary)" }}>Eco-friendly, clean, and always on-demand.</p>
          </div>

          <div data-aos="fade-up" className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FaBiking className="text-5xl mb-4 mx-auto" style={{ color: "var(--primary)" }} />,
                title: "Cycle",
                desc: "Zero emission, stay active and fit. Popular for quick commutes.",
               
              },
              {
                icon: <FaLeaf className="text-5xl mb-4 mx-auto" style={{ color: "var(--primary)" }} />,
                title: "E-Scooter",
                desc: "Zip around campus, recharge anywhere. Sustainable speed.",
               
              },
              {
                icon: <FaCarSide className="text-5xl mb-4 mx-auto" style={{ color: "var(--primary)" }} />,
                title: "Car",
                desc: "Share a ride, solo errands, or group study trips. Convenient hubs.",
               
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl shadow-md p-8 flex flex-col items-center hover:shadow-lg transition"
                style={{ background: "var(--bg-card)", color: "var(--text)" }}
              >
                {icon}
                <h3 className="font-bold text-xl mb-2" style={{ color: "var(--primary-dark)" }}>{title}</h3>
                <p className="text-center" style={{ color: "var(--text-muted)" }}>{desc}</p>
                
              </div>
            ))}
          </div>
        </section>

      
        <section className="max-w-6xl mx-auto px-6 lg:px-10 pb-16">
          <div data-aos="fade-up" className="grid gap-6 md:grid-cols-3">
            {[
              { icon: FaClock, text: "Fast pickup" },
              { icon: FaRupeeSign, text: "Student-friendly pricing" },
              { icon: FaLeaf, text: "Eco-conscious" },
            ].map(({ icon: Icon, text }, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl shadow p-4"
                style={{ background: "var(--bg-card)", color: "var(--text)" }}
              >
                <Icon className="text-2xl" style={{ color: "var(--primary)" }} />
                <div>
                  <p className="font-semibold" style={{ color: "var(--secondary)" }}>{text}</p>
                  <p style={{ color: "var(--text-muted)" }}>
                    {[
                      "Booking to ride in just a few minutes.",
                      "Pay only for the time you actually ride.",
                      "Cycles and EVs to keep your campus greener.",
                    ][i]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      
        <section className="max-w-6xl mx-auto px-6 lg:px-10 pb-20">
          <h2
            data-aos="fade-up"
            className="text-4xl font-bold text-center mb-10"
            style={{ color: "var(--secondary)" }}
          >
            About Wheels
          </h2>

          <div data-aos="fade-up" className="grid md:grid-cols-2 gap-10 items-center">
            <div className="leading-relaxed space-y-6 text-justify" style={{ color: "var(--text-muted)" }}>
              <p>At Campus Wheels, the goal is to make moving around campus easy, affordable, and eco-friendly for everyone.</p>
              <p>A diverse fleet of scooters, cycles, and compact cars is available to match different schedules and lifestyles.</p>
              <p>Vehicles are regularly maintained and sanitized for a clean and safe ride.</p>
              
              <p style={{ color: "var(--text)" }}>
                Campus Wheels aims to build a vibrant campus community that values convenience and sustainability.
              </p>
            </div>

            <div className="flex justify-center">
              <img
                src="https://blog.ptvgroup.com/wp-content/uploads/2024/06/Mobility-Hubs.png"
                alt="Mobility Hubs"
                className="rounded-lg shadow-lg max-w-full h-auto"
              />
            </div>
          </div>
        </section>

        {open && <ChatWindow onClose={() => setOpen(false)} />}
        <Chatapp onClick={() => setOpen(true)} />
      </div>

      <Footer />
    </div>
  );
}

export default HomePage;
