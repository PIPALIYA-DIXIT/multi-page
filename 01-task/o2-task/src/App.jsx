import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = ["Personal Info", "Skills", "Review"];

export default function App() {
  const [step, setStep] = useState(0);

  
  const [dark, setDark] = useState(() => {
  
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    photo: "",
    skill: "",
    skills: [],
    experience: 1,
  });

  const fileRef = useRef(null);

  
  useEffect(() => {
    const html = document.documentElement;
    if (dark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const saved = localStorage.getItem("formData");
    if (saved) setFormData(JSON.parse(saved));
  }, []);

  
  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  const next = () => validateStep() && setStep((p) => p + 1);
  const prev = () => setStep((p) => p - 1);

  const validateStep = () => {
    if (step === 0) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^[0-9]{10}$/;

      if (
        !formData.firstName ||
        !formData.lastName ||
        !emailRegex.test(formData.email) ||
        !phoneRegex.test(formData.phone)
      ) {
        alert("Please enter valid personal details");
        return false;
      }
    }
    return true;
  };

  const addSkill = () => {
    if (formData.skill.trim()) {
      setFormData({
        ...formData,
        skills: [...formData.skills, formData.skill],
        skill: "",
      });
    }
  };

  const removeSkill = (index) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index),
    });
  };

  const uploadPhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () =>
      setFormData({ ...formData, photo: reader.result });
    reader.readAsDataURL(file);
  };

  const submit = () => {
    alert("🎉 Form Submitted Successfully!");
    localStorage.removeItem("formData");
    setStep(0);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      photo: "",
      skill: "",
      skills: [],
      experience: 1,
    });
  };

  return (
    <div className="
      min-h-screen flex items-center justify-center
      bg-gray-100 text-gray-900
      dark:bg-gray-900 dark:text-gray-100
      transition-colors duration-200
    ">
      <div className="
        w-full max-w-xl rounded-xl p-6 shadow-lg
        bg-white border border-gray-200
        dark:bg-gray-800 dark:border-gray-700
      ">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Multi-Step Signup
          </h2>

          <button
            onClick={() => setDark(!dark)}
            className="
              px-3 py-1 text-sm rounded
              bg-gray-200 text-gray-800 hover:bg-gray-300
              dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600
              transition-all duration-200
            "
          >
            {dark ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="flex justify-between mb-6">
          {steps.map((s, i) => (
            <div
              key={i}
              className={`flex-1 text-center text-sm ${
                step >= i
                  ? "text-blue-500 dark:text-blue-400 font-bold"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              {s}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
            >
              <Input 
                label="First Name" 
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} 
              />

              <Input 
                label="Last Name" 
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} 
              />

              <Input 
                label="Email" 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
              />

              <Input 
                label="Phone" 
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
              />

              <input ref={fileRef} type="file" hidden onChange={uploadPhoto} />

              <button 
                className="
                  mt-2 px-4 py-2 rounded 
                  bg-blue-500 text-white hover:bg-blue-600
                  dark:bg-blue-600 dark:hover:bg-blue-700
                  transition-colors duration-200
                "
                onClick={() => fileRef.current.click()}
              >
                Upload Photo
              </button>

              {formData.photo && (
                <img 
                  src={formData.photo} 
                  alt="Profile" 
                  className="mt-3 w-24 h-24 rounded-full object-cover border border-gray-300 dark:border-gray-600" 
                />
              )}
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
            >
              <select
                className="
                  w-full p-2 rounded border
                  bg-white text-gray-900 border-gray-300
                  dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                "
                value={formData.skill}
                onChange={(e) => setFormData({ ...formData, skill: e.target.value })}
              >
                <option value="">Select Skill</option>
                <option>React</option>
                <option>JavaScript</option>
                <option>Node</option>
                <option>CSS</option>
              </select>

              <button
                onClick={addSkill}
                className="
                  mt-2 px-3 py-1 rounded 
                  bg-green-500 text-white hover:bg-green-600
                  dark:bg-green-600 dark:hover:bg-green-700
                  transition-colors duration-200
                "
              >
                Add Skill
              </button>

              <div className="flex flex-wrap gap-2 mt-3">
                {formData.skills.map((s, i) => (
                  <span
                    key={i}
                    className="
                      px-2 py-1 rounded flex items-center gap-2
                      bg-blue-100 text-gray-900
                      dark:bg-blue-900 dark:text-gray-100
                    "
                  >
                    {s}
                    <button 
                      onClick={() => removeSkill(i)}
                      className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                    >
                      ❌
                    </button>
                  </span>
                ))}
              </div>

              <label className="block mt-4 text-gray-700 dark:text-gray-300">
                Experience: {formData.experience} Years
              </label>

              <input 
                type="range" 
                min="1" 
                max="10"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                className="
                  w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer
                  dark:bg-gray-700
                " 
              />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <pre className="
                p-4 rounded text-sm overflow-auto
                bg-gray-100 text-gray-900
                dark:bg-gray-700 dark:text-gray-100
              ">
                {JSON.stringify(formData, null, 2)}
              </pre>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between mt-6">
          {step > 0 && (
            <button 
              onClick={prev}
              className="
                px-4 py-2 rounded 
                bg-gray-300 text-gray-800 hover:bg-gray-400
                dark:bg-gray-600 dark:text-gray-100 dark:hover:bg-gray-500
                transition-colors duration-200
              "
            >
              Back
            </button>
          )}

          {step < 2 ? (
            <button 
              onClick={next}
              className="
                px-4 py-2 rounded 
                bg-blue-500 text-white hover:bg-blue-600
                dark:bg-blue-600 dark:hover:bg-blue-700
                transition-colors duration-200
              "
            >
              Next
            </button>
          ) : (
            <button 
              onClick={submit}
              className="
                px-4 py-2 rounded 
                bg-green-500 text-white hover:bg-green-600
                dark:bg-green-600 dark:hover:bg-green-700
                transition-colors duration-200
              "
            >
              Submit
            </button>
          )}
        </div>

      </div>
    </div>
  );
}


const Input = ({ label, ...props }) => (
  <div className="mb-3">
    <label className="block text-sm mb-1 text-gray-700 dark:text-gray-300">
      {label}
    </label>
    <input
      {...props}
      className="
        w-full p-2 rounded border
        bg-white text-gray-900 border-gray-300
        dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600
        focus:outline-none focus:ring-2 focus:ring-blue-500
        placeholder-gray-500 dark:placeholder-gray-400
        transition-colors duration-200
      "
    />
  </div>
);