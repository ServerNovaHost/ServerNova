import React from "react";
import { FaServer } from "react-icons/fa";

const VPS_SERVERS = [
  {
    name: "🌩️ CLOUD VPS1",
    specs: ["8GB 4core", "200GB SSD", "Speed 2000+mbps", "Hard Route Spacial", "VALIDITY 30days"],
    desc: "VPS SERIES 103.227, 103.186, 103.85, 103.182 & more...",
    price: "₹1199",
  },
  {
    name: "🏅 GOLD VPS1",
    specs: ["16GB 8core", "400GB SSD", "High Speed 5000+mbps", "Hard Route Spacial", "VALIDITY 30days"],
    desc: "VPS SERIES 103.103, 103.87, 103.54",
    price: "₹2499",
  },
  {
    name: "🥇 GOLD VPS2",
    specs: ["8GB 4core", "400GB SSD", "High Speed 4000+mbps", "Hard Route Spacial", "VALIDITY 30days"],
    desc: "VPS SERIES 103.103, 103.87, 103.54",
    price: "₹1699",
  },
  {
    name: "💎 DIAMOND VPS1",
    specs: ["16GB 8core", "400GB SSD", "High Speed 6000+mbps", "Hard Route Spacial", "VALIDITY 30days"],
    desc: "VPS SERIES 103.184",
    price: "₹2950",
  },
  {
    name: "💠 DIAMOND VPS2",
    specs: ["32GB 16core", "400GB SSD", "High Speed 7000+mbps", "Hard Route Spacial", "VALIDITY 30days"],
    desc: "VPS SERIES 103.184",
    price: "₹3699",
  },
  {
    name: "🚀 ULTRA VPS (8GB)",
    specs: ["8GB 4core", "400GB SSD", "High Speed 3000+mbps", "Hard Route Spacial 100% Working", "VALIDITY 30days"],
    desc: "VPS SERIES 160.25, 154.16",
    price: "₹1799",
  },
  // {
  //   name: "⚡ ULTRA VPS (8GB)",
  //   specs: [
  //     "8GB 4core",
  //     "400GB SSD",
  //     "High Speed 3000+mbps",
  //     "Hard Route Spacial 100% Working",
  //     "VALIDITY 30days",
  //   ],
  //   desc: "VPS SERIES 160.25, 154.16",
  //   price: "₹1799",
  // },
  {
    name: "More VPS Available In Stock (4GB, 8GB, 16GB, 32GB (IPv6))",
    specs: [
      "103.54.26",
      "103.186.44",
      "103.181",
      "103.182",
      "103.227",
      "103.93.17x",
      "103.54 (GOLD SERVER 3.0GHz)",
      "103.148",
      "103.225",
      "103.87 (GOLD SERVER 3.0GHz)",
      "103.103 (GOLD SERVER 3.0GHz)",
      "103.101",
      "103.47.x",
      "103.184 (Diamond Pro AMD 3.1GHz)",
      "43.225.74",
      "43.240.4",
    ],
    desc: "Premium stock of VPS servers — including GOLD & DIAMOND PRO series with unmatched performance and speed.",
  },
  {
    name: "Fine Series IP Available In Stock (4GB, 8GB, 16GB, 32GB)",
    specs: [
      "168.220",
      "103.99  (ipv6)",
      "103.82.72",
      "103.93.213",
      "103.85.118",
      "103.82.74",
      "103.189.147",
      "103.83.x",
      "103.195",
    ],
    desc: "More VPS servers",
  },
  {
    name: "Ultra VPS/RDP (4GB, 8GB, 16GB)",
    specs: [
      "103.243",
      "163.227",
      "160.191",
      "154.49",
      "103.124",
      "160.25",
      "103.15",
    ],
    desc: "Ultra VPS/RDP servers with high-speed connectivity and robust performance for demanding applications.",
  },
];

const VPSServers = () => {
  const handleBuyNow = (serverName) => {
    const message = `Hi, I want to buy ${serverName} VPS. Please share details.`;
    window.open(`https://wa.me/+919768409845?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section className="relative mt-10">

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {VPS_SERVERS.map((server, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl shadow-lg bg-gradient-to-br 
            from-white/90 to-blue-50/80 dark:from-gray-800/90 dark:to-gray-900/90 
            border border-gray-200 dark:border-gray-700 
            transition-all duration-500 cursor-pointer flex flex-col justify-between 
            hover:scale-105 hover:shadow-2xl hover:border-blue-500 hover:bg-gradient-to-tr 
            hover:from-blue-100 hover:to-indigo-100 dark:hover:from-cyan-900/40 dark:hover:to-blue-900/40"
            
          >
            <h4 className="text-xl font-bold mb-2 text-blue-600 dark:text-blue-400 flex items-center gap-2">
              <FaServer /> {server.name}
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">{server.desc}</p>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc pl-4 space-y-1 mb-4">
              {server.specs.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
            <div className="flex justify-between items-center mt-auto">
              <span className="text-lg font-semibold text-green-600 dark:text-green-400 drop-shadow-md">
                {server.price}
              </span>
              <button
                onClick={() => handleBuyNow(server.name)}
                className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-1 rounded-lg 
                hover:scale-105 active:scale-95 transition-transform duration-200 shadow-md"
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VPSServers;
