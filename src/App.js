import React, { useState, useEffect, useRef } from "react";
import IPServers from "./components/IPServers";
import VPSServers from "./components/VPSServers";
import { FaWhatsapp } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";

function App() {
  const [menuOpen, setMenuOpen] = useState(false); // ✅ Move this inside function
  const [darkMode, setDarkMode] = useState(false);

  const ipRef = useRef(null);
  const vpsRef = useRef(null);
  const homeRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // smooth scroll helper
  const scrollToSection = (ref) => {
  if (ref === homeRef) {
    // Instantly jump to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    // Smooth scroll for other sections
    ref.current?.scrollIntoView({ behavior: "smooth" });
  }
};


  return (
    <div
      className={`min-h-screen transition-colors duration-700 ${
        darkMode
          ? "bg-gradient-to-br from-[#0a0f1f] via-[#121a2e] to-[#1a103d] text-white"
          : "bg-gradient-to-br from-blue-100 via-white to-purple-100 text-gray-900"
      }`}
    >
      {/* Navbar */}
      <header className="flex justify-between items-center px-6 py-4 shadow-lg bg-white/90 dark:bg-gray-900/70 backdrop-blur-lg sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700"> 
        <h1 ref={homeRef} 
        className="text-2xl font-bold tracking-wide drop-shadow-md" > 
        ServerVerse 🌐 
        </h1> 
        {/* Hamburger Menu (Mobile Only) */} 
        <div className="md:hidden flex items-center"> 
        <button onClick={() => setMenuOpen(!menuOpen)} 
        className="text-2xl focus:outline-none" > 
        {menuOpen ? "✖️" : "☰"} 
        </button> 
        </div> 
        {/* Navigation Links (Hidden on Mobile) */} 
        <div className="hidden md:flex items-center gap-4"> 
          <button onClick={() => scrollToSection(homeRef)} 
          className="text-sm font-medium hover:text-blue-500 dark:hover:text-blue-400 transition-colors" > 
          Home 
          </button> 
          <button onClick={() => scrollToSection(ipRef)} 
          className="text-sm font-medium hover:text-blue-500 dark:hover:text-blue-400 transition-colors" > 
          IP Servers 
          </button> 
          <button onClick={() => scrollToSection(vpsRef)} 
          className="text-sm font-medium hover:text-blue-500 dark:hover:text-blue-400 transition-colors" > 
          VPS Servers 
          </button> 
          <button onClick={() => scrollToSection(featuresRef)} 
          className="text-sm font-medium hover:text-blue-500 dark:hover:text-blue-400 transition-colors" > 
          Features 
          </button> 
          {/* WhatsApp Button (Always Visible) */} 
          <a href="https://wa.me/+919167154688?text=Hi%20there!%20I'm%20exploring%20your%20ServerVerse%20website%20and%20would%20love%20to%20know%20more%20about%20your%20server%20plans." 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center gap-2 px-3 py-1.5 bg-green-500 text-white rounded-full hover:bg-green-600 transition-all shadow-md" > 
          <FaWhatsapp className="text-xl" /> 
          {/* WhatsApp Icon */} 
          <span className="font-medium">
            WhatsApp
          </span> 
          </a> 
          {/* Dark/Light Toggle */} 
          <button onClick={toggleTheme} 
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition-transform shadow-md" > 
          {darkMode ? "🌞" : "🌙"} 
          </button> 
          </div> 
          {/* Mobile Dropdown Menu */} 
          {menuOpen && 
          ( 
          <div 
          className="absolute top-16 left-0 w-full bg-white/95 dark:bg-gray-900/90 flex flex-col items-center gap-4 py-4 shadow-lg md:hidden z-40 border-t border-gray-200 dark:border-gray-700"> 
          <button onClick={() => { scrollToSection(homeRef); setMenuOpen(false); }} 
          className="text-sm font-medium hover:text-blue-500 dark:hover:text-blue-400 transition-colors" > 
          Home </button> <button onClick={() => { scrollToSection(ipRef); setMenuOpen(false); }} 
          className="text-sm font-medium hover:text-blue-500 dark:hover:text-blue-400 transition-colors" > 
          IP Servers </button> <button onClick={() => { scrollToSection(vpsRef); setMenuOpen(false); }} 
          className="text-sm font-medium hover:text-green-500 dark:hover:text-green-400 transition-colors" > 
          VPS Servers </button> <button onClick={() => { scrollToSection(vpsRef); setMenuOpen(false); }} 
          className="text-sm font-medium hover:text-green-500 dark:hover:text-green-400 transition-colors" > 
          Features 
          </button> 
          </div> )} 
          </header>

      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
          Welcome to ServerVerse! 🌐
        </h1>
        <h2 className="text-4xl font-bold mb-4 drop-shadow-lg">
          Powerful Virtual Servers at Best Prices 💻
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto drop-shadow-sm">
          Choose from a range of IPs and VPS servers — reliable, fast, and 24/7
          active!
        </p>
      </section>

      {/* Main Sections */}
      <main className="max-w-7xl mx-auto flex flex-col gap-10 px-6 pb-16">
        {/* IP Section */}
        <div
          ref={ipRef}
          className={`group bg-white/90 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-2xl p-8 border border-gray-300 dark:border-gray-700 
          transition-all duration-500 hover:-translate-y-2 
          hover:shadow-blue-500/40 relative overflow-hidden`}
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
            bg-gradient-to-br from-blue-100 via-purple-100 to-blue-200 
            dark:from-cyan-900/40 dark:via-blue-900/40 dark:to-purple-900/40
            rounded-2xl blur-sm"
          ></div>

          <div className="relative z-10">
            <h3 className="text-3xl font-semibold mb-6 border-b border-gray-300 dark:border-gray-700 pb-3 text-blue-500 text-center drop-shadow">
              🌍 IP Linux Servers
            </h3>
            <IPServers />
          </div>
        </div>

        {/* VPS Section */}
        <div
          ref={vpsRef}
          className={`group bg-white/90 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-2xl p-8 border border-gray-300 dark:border-gray-700 
          transition-all duration-500 hover:-translate-y-2 
          hover:shadow-blue-500/40 relative overflow-hidden`}
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
            bg-gradient-to-br from-blue-100 via-purple-100 to-blue-200 
            dark:from-cyan-900/40 dark:via-blue-900/40 dark:to-purple-900/40
            rounded-2xl blur-sm"
          ></div>

          <div className="relative z-10">
            <h3 className="text-3xl font-semibold mb-6 border-b border-gray-300 dark:border-gray-700 pb-3 text-green-500 text-center drop-shadow">
              ⚙️ VPS Servers
            </h3>
            <VPSServers />
          </div>
        </div>
      </main>
      {/* Features Section */}
      <section
      ref={featuresRef}
        className="relative z-10 py-14 px-8 mt-10 rounded-2xl max-w-6xl mx-auto 
        bg-white/90 dark:bg-gray-800/80 shadow-2xl border border-gray-300 dark:border-gray-700 
        backdrop-blur-md transition-all duration-500"
      >
        <h2 className="text-4xl font-bold text-center mb-10 text-transparent bg-clip-text 
        bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 dark:from-cyan-400 dark:via-green-400 dark:to-purple-400">
          ⚙️ Our Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-blue-400/40 transition-all">
            <h3 className="text-xl font-semibold mb-2 text-blue-600 dark:text-blue-400">Powerful VPS Performance</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              Experience blazing-fast performance with dedicated cores, SSD storage, and optimized routing — built to handle heavy workloads smoothly.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-green-400/40 transition-all">
            <h3 className="text-xl font-semibold mb-2 text-green-600 dark:text-green-400">Instant Activation</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              Get your IP or VPS instantly after purchase. Our automated deployment ensures you start using your server in seconds, not hours.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-purple-400/40 transition-all">
            <h3 className="text-xl font-semibold mb-2 text-purple-600 dark:text-purple-400">99.9% Uptime Guarantee</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              With global data centers and redundant network infrastructure, ServerVerse ensures your services are online around the clock.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-red-400/40 transition-all">
            <h3 className="text-xl font-semibold mb-2 text-red-600 dark:text-red-400">Global IP Locations</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              Choose from multiple international IP locations — including Asia, Europe, and the Americas — for faster connectivity and local access.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-yellow-400/40 transition-all">
            <h3 className="text-xl font-semibold mb-2 text-yellow-600 dark:text-yellow-400">Full Root Access</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              Enjoy total control over your VPS. Configure, install, or manage anything — full SSH and root access come standard with every plan.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-pink-400/40 transition-all">
            <h3 className="text-xl font-semibold mb-2 text-pink-600 dark:text-pink-400">Premium Network Speed</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              Our servers operate on gigabit lines ensuring top-tier performance for streaming, automation, or hosting critical workloads.
            </p>
          </div>

          {/* Feature 7 */}
          <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-indigo-400/40 transition-all">
            <h3 className="text-xl font-semibold mb-2 text-indigo-600 dark:text-indigo-400">Secure & Reliable</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              ServerVerse uses enterprise-grade encryption and security firewalls to keep your servers safe from DDoS or unauthorized access.
            </p>
          </div>

          {/* Feature 8 */}
          <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-teal-400/40 transition-all">
            <h3 className="text-xl font-semibold mb-2 text-teal-600 dark:text-teal-400">24/7 Human Support</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              Our expert team is available all day, every day — ready to assist you instantly via chat, WhatsApp, or email support.
            </p>
          </div>
        </div>
      </section>
      
      {/* ================= CUSTOMER FEEDBACK SECTION ================= */}
      <section
        className="relative z-10 py-16 px-6 mt-10 max-w-6xl mx-auto rounded-2xl 
        bg-white/90 dark:bg-gray-800/80 shadow-2xl border border-gray-300 dark:border-gray-700 
        backdrop-blur-md transition-all duration-500"
      >
        <h2 className="text-4xl font-bold text-center mb-10 text-transparent bg-clip-text 
        bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 dark:from-purple-400 dark:via-blue-400 dark:to-green-400">
          💬 Customer Feedback
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-gray-700">
            <p className="text-gray-700 dark:text-gray-300 italic">
              “Excellent VPS servers with stable uptime and lightning-fast setup. Their support team really knows what they’re doing!”
            </p>
            <div className="flex items-center mt-4 gap-4">
              <img
                src="https://randomuser.me/api/portraits/men/45.jpg"
                alt="Rahul Mehta"
                className="w-14 h-14 rounded-full"
              />
              <div>
                <h4 className="font-semibold text-lg">Rahul Mehta</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">Startup Founder</p>
                <span className="text-yellow-400">★★★★★</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-gray-700">
            <p className="text-gray-700 dark:text-gray-300 italic">
              “Super reliable network and quick activation. I got my server running within minutes. Highly recommended!”
            </p>
            <div className="flex items-center mt-4 gap-4">
              <img
                src="https://randomuser.me/api/portraits/women/68.jpg"
                alt="Priya Sharma"
                className="w-14 h-14 rounded-full"
              />
              <div>
                <h4 className="font-semibold text-lg">Priya Sharma</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">Cloud Engineer</p>
                <span className="text-yellow-400">★★★★☆</span>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-gray-700">
            <p className="text-gray-700 dark:text-gray-300 italic">
              “Their VPS speed is unbeatable. Been using ServerVerse for 6 months — zero downtime and great customer service.”
            </p>
            <div className="flex items-center mt-4 gap-4">
              <img
                src="https://randomuser.me/api/portraits/men/33.jpg"
                alt="Ankit Rao"
                className="w-14 h-14 rounded-full"
              />
              <div>
                <h4 className="font-semibold text-lg">Ankit Rao</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">Web Developer</p>
                <span className="text-yellow-400">★★★★★</span>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-gray-700">
            <p className="text-gray-700 dark:text-gray-300 italic">
              “Affordable pricing with global IP options. The connection speed and uptime exceeded my expectations.”
            </p>
            <div className="flex items-center mt-4 gap-4">
              <img
                src="https://randomuser.me/api/portraits/women/12.jpg"
                alt="Simran Kaur"
                className="w-14 h-14 rounded-full"
              />
              <div>
                <h4 className="font-semibold text-lg">Simran Kaur</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">Marketing Manager</p>
                <span className="text-yellow-400">★★★★★</span>
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-gray-700">
            <p className="text-gray-700 dark:text-gray-300 italic">
              “Smooth and secure VPS — perfect for automation and projects. The dark mode site is a nice touch too!”
            </p>
            <div className="flex items-center mt-4 gap-4">
              <img
                src="https://randomuser.me/api/portraits/men/90.jpg"
                alt="Vivek Nair"
                className="w-14 h-14 rounded-full"
              />
              <div>
                <h4 className="font-semibold text-lg">Vivek Nair</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">System Admin</p>
                <span className="text-yellow-400">★★★★☆</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ================= END CUSTOMER FEEDBACK SECTION ================= */}


      {/* Contact Section */}
      <section
        className={`text-center py-10 px-6 mt-10 rounded-2xl max-w-2xl mx-auto shadow-xl 
        bg-gradient-to-r from-green-50 via-white to-green-100 
        dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 border border-green-200 dark:border-gray-700`}
      >
        <h2 className="text-3xl font-extrabold mb-2 text-gray-900 dark:text-white">
          Need help? <span className="text-green-600 dark:text-green-400">We’re on it.</span>
        </h2>
        <p className="text-base text-gray-700 dark:text-gray-300 max-w-md mx-auto mb-5 leading-relaxed">
          Our <span className="font-semibold text-green-600 dark:text-green-400">ServerVerse</span> experts are available 24×7.
          Contact us anytime if you need support.
        </p>

        {/* Chat Button */}
        <div className="flex items-center gap-4 flex justify-center items-center gap-4 mt-6">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/+919167154688?text=Hi!%20I%20am%20exploring%20ServerVerse%20and%20want%20to%20know%20more%20about%20your%20servers."
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white 
        px-5 py-2.5 rounded-full text-base font-semibold transition-all duration-300 
        hover:scale-105 shadow-md"
      >
        <FaWhatsapp className="text-xl" />
        WhatsApp
      </a>

      {/* Telegram Button */}
      <a
        href="https://t.me/Tiger_see"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white 
        px-5 py-2.5 rounded-full text-base font-semibold transition-all duration-300 
        hover:scale-105 shadow-md"
      >
        <FaTelegramPlane className="text-xl" />
        Telegram
      </a>
    </div>
      </section>

      <footer className="relative flex items-center justify-center py-6 border-t border-gray-300 dark:border-gray-700 text-sm bg-white/20 dark:bg-black/30 backdrop-blur-lg shadow-inner">
  <p className="text-gray-700 dark:text-gray-300">
    © {new Date().getFullYear()} <span className="font-semibold text-blue-500">ServerVerse</span> — All rights reserved.
  </p>

  {/* Telegram Icon on Right inside Circle */}
  <a
    href="https://t.me/Tiger_see"
    target="_blank"
    rel="noopener noreferrer"
    className="absolute right-6 bg-[#0088cc] p-2 rounded-full hover:scale-110 transition-transform duration-300 shadow-md"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="white"
      viewBox="0 0 24 24"
      className="w-5 h-5"
    >
      <path d="M9.993 15.674 9.8 19.4a.75.75 0 0 0 1.26.57l2.38-2.07 4.63 3.41a.75.75 0 0 0 1.17-.45l3.76-17.36a.75.75 0 0 0-1.02-.84L1.74 9.06a.75.75 0 0 0 .03 1.42l6.06 1.95 11.18-6.83-8.98 10.07z" />
    </svg>
  </a>
</footer>
    </div>
  );
}

export default App;
