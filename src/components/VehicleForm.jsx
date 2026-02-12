import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Fuel,
  Gauge,
  Users,
  Wallet,
  Sparkles,
  Loader2,
  Sun,
  Moon,
} from "lucide-react";

export default function VehicleForm() {
  const [formData, setFormData] = useState({
    Seats: "",
    EngineCC: "",
    FuelType: "",
    UseType: "",
    Category: "",
  });
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/recommend", formData);
      setResult(res.data);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-start py-2 px-2 transition-colors duration-700 ${
        darkMode
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-gray-100"
          : "bg-gradient-to-br from-indigo-100 via-sky-50 to-cyan-100 text-gray-800"
      }`}
    >
      {/* HEADER */}
      <div
        className={`relative text-center w-full py-10 mb-8 shadow-lg ${
          darkMode
            ? "bg-gradient-to-r from-indigo-900 via-cyan-800 to-sky-700"
            : "bg-gradient-to-r from-indigo-600 via-sky-500 to-cyan-400"
        } text-white`}
      >
        <h1 className="text-4xl font-extrabold flex justify-center items-center gap-3 drop-shadow-lg">
          <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
          AI Vehicle Selector
        </h1>
        <p className="text-sm opacity-90 mt-2">
          Discover your perfect car using intelligent AI insights 🚗✨
        </p>

        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="absolute right-6 top-6 bg-white/20 hover:bg-white/30 dark:bg-black/30 dark:hover:bg-black/50 rounded-full p-2 transition-all"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-yellow-300" />
          ) : (
            <Moon className="w-5 h-5 text-gray-200" />
          )}
        </button>
      </div>

      {/* FORM + RESULTS SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-7xl px-4 md:px-8"
      >
        <div
          className={`rounded-3xl shadow-xl border backdrop-blur-xl transition-all duration-500 p-10 ${
            darkMode
              ? "bg-gray-900/60 border-gray-700"
              : "bg-white/70 border-gray-200"
          }`}
        >
          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {[
              { name: "Seats", placeholder: "Seats (e.g. 4)", icon: Users },
              { name: "EngineCC", placeholder: "Engine Capacity (CC)", icon: Gauge },
              { name: "FuelType", placeholder: "Fuel Type (Hybrid/Petrol/Electric)", icon: Fuel },
              { name: "UseType", placeholder: "Usage Type (Family/Offroad/City)", icon: Car },
              { name: "Category", placeholder: "Category (SUV/Hatchback/Sedan)", icon: Wallet },
            ].map(({ name, placeholder, icon: Icon }) => (
              <motion.div
                key={name}
                whileHover={{ scale: 1.03 }}
                className={`flex items-center rounded-2xl shadow-md border p-4 focus-within:ring-2 transition-all ${
                  darkMode
                    ? "bg-gray-800 border-gray-700 focus-within:ring-cyan-400"
                    : "bg-white border-gray-200 focus-within:ring-indigo-400"
                }`}
              >
                <Icon
                  className={`w-5 h-5 mr-3 ${
                    darkMode ? "text-cyan-400" : "text-indigo-500"
                  }`}
                />
                <input
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  type="text"
                  className={`flex-1 outline-none bg-transparent text-base tracking-wide ${
                    darkMode ? "text-gray-100 placeholder-gray-400" : "text-gray-800"
                  }`}
                />
              </motion.div>
            ))}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(99,102,241,0.6)" }}
              whileTap={{ scale: 0.97 }}
              disabled={loading}
              className="col-span-1 md:col-span-2 mt-4 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold py-3 rounded-2xl shadow-lg hover:shadow-2xl transition-all flex justify-center items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" /> Analyzing your preferences...
                </>
              ) : (
                <>
                  Get Recommendations <span className="text-lg">🚀</span>
                </>
              )}
            </motion.button>
          </motion.form>

          {/* RESULTS */}
          <AnimatePresence>
            {!loading && result && result.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-12"
              >
                <h2 className="text-2xl font-bold text-center mb-8">
                  🔍 Recommended Vehicles
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {result.map((v, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05, y: -4 }}
                      transition={{ type: "spring", stiffness: 250 }}
                      className={`p-6 rounded-2xl shadow-lg border hover:shadow-2xl transition-all ${
                        darkMode
                          ? "bg-gray-800/80 border-gray-700 hover:border-cyan-400"
                          : "bg-gradient-to-br from-white via-gray-50 to-indigo-50 border-gray-200 hover:border-indigo-400"
                      }`}
                    >
                      <p
                        className={`text-xl font-bold flex items-center gap-2 ${
                          darkMode ? "text-cyan-400" : "text-indigo-700"
                        }`}
                      >
                        <Car className="w-5 h-5" /> {v.Name}
                      </p>
                      <div className="text-sm mt-3 space-y-1 leading-relaxed">
                        <p>👥 Seats: {v.Seats}</p>
                        <p>⚙️ Engine: {v.EngineCC} CC</p>
                        <p>⛽ Fuel: {v.FuelType}</p>
                        <p>🚙 Category: {v.Category}</p>
                        <p>🏠 Use: {v.UseType}</p>
                        <p>🛣️ Mileage: {v.Mileage} km/l</p>
                      </div>
                      <p
                        className={`font-bold mt-3 text-right text-lg ${
                          darkMode ? "text-emerald-400" : "text-green-600"
                        }`}
                      >
                        Rs. {v.Price.toLocaleString()}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Custom Scrollbar Styling */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: ${darkMode ? "#06b6d4" : "#6366f1"};
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}

