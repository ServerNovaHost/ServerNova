import React from "react";
import { FaServer } from "react-icons/fa";

const servers = [
  {
    name: "IP LINUX",
    specs: [
      "2GB 2core",
      "50GB SSD",
      "High speed Linux",
      "Hard Route Spacial",
      "VALIDITY 30days",
    ],
    desc: "LINUX IP SERIES 103.182, 103.227, 103.85 & more (ALL 103 series Available)",
    price: "₹500",
  },
  {
    name: "IP LINUX",
    specs: [
      "4GB 2core",
      "100GB SSD",
      "High speed Linux",
      "Hard Route Spacial",
      "VALIDITY 30days",
    ],
    desc: "LINUX IP SERIES 103.182, 103.227, 103.85 & more (ALL 103 series Available)",
    price: "₹799",
  },
  {
    name: "IP LINUX",
    specs: [
      "8GB 4core",
      "200GB SSD",
      "High speed Linux",
      "Hard Route Spacial",
      "VALIDITY 30days",
    ],
    desc: "LINUX IP SERIES 103.182, 103.227, 103.85 & more (ALL 103 series Available)",
    price: "₹1050",
  },
  {
    name: "IP 129.227",
    specs: [
      "8GB 4core",
      "200GB SSD",
      "High speed",
      "Hard Route Spacial",
      "VALIDITY 30days",
    ],
    desc: "LINUX IP SERIES 129.227 (Port: 62000)",
    price: "₹1050",
  },
  {
    name: "IP 168.81",
    specs: [
      "8GB 4core",
      "200GB SSD",
      "High speed",
      "Rotational IP",
      "VALIDITY 30days",
    ],
    desc: "LINUX IP SERIES 168.81 (Port: 8000)",
    price: "₹800",
  },
  {
    name: "IP 95.135",
    specs: [
      "8GB 4core",
      "200GB SSD",
      "High speed",
      "Hard Route Spacial",
      "VALIDITY 30days",
    ],
    desc: "LINUX IP SERIES 95.135",
    price: "₹999",
  },
  {
    name: "More IP Available In Stock",
    heading: "4GB, 8GB, 16GB, 32GB (IPv6)",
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
    desc: "More IP servers — including GOLD & DIAMOND PRO series with unmatched performance and speed.",
  },
  {
    name: "Fine Series IP Available In Stock",
    heading: "4GB, 8GB, 16GB, 32GB",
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
    desc: "More IP servers",
  },
];

const IPServers = () => {
  const handleBuyNow = (server) => {
    const message = `Hi, I want to buy *${server.name}* server${
      server.heading ? ` (${server.heading})` : ""
    } ${server.specs.join(", ")}\n\nPlease share the details.`;
    window.open(
      `https://wa.me/+919768409845?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section className="relative mt-10">
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {servers.map((server, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl shadow-lg bg-gradient-to-br 
            ${
              server.name.includes("BOSS")
                ? "from-yellow-50 to-yellow-100 dark:from-yellow-900/40 dark:to-yellow-800/30 border-yellow-300"
                : "from-white/90 to-blue-50/80 dark:from-gray-800/90 dark:to-gray-900/90 border-gray-200 dark:border-gray-700"
            }
            transition-all duration-500 cursor-pointer flex flex-col justify-between 
            hover:scale-105 hover:shadow-2xl hover:border-blue-500 hover:bg-gradient-to-tr 
            hover:from-blue-100 hover:to-indigo-100 dark:hover:from-cyan-900/40 dark:hover:to-blue-900/40`}
          >
            <h4
              className={`text-xl font-bold mb-2 flex items-center gap-2 ${
                server.name.includes("BOSS")
                  ? "text-yellow-600 dark:text-yellow-400"
                  : "text-blue-600 dark:text-blue-400"
              }`}
            >
              <FaServer /> {server.name}
            </h4>

            {server.heading && (
              <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-2">
                {server.heading}
              </h3>
            )}

            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              {server.desc}
            </p>

            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc pl-4 space-y-1 mb-4">
              {server.specs.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>

            <div className="flex justify-between items-center mt-auto">
              {server.price && (
                <span className="text-lg font-semibold text-green-600 dark:text-green-400 drop-shadow-md">
                  {server.price}
                </span>
              )}
              <button
                onClick={() => handleBuyNow(server)}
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

export default IPServers;
