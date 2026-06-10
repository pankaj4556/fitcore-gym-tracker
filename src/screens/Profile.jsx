import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { User, Settings, Check, Camera, Sparkles } from 'lucide-react';

export default function Profile({ member, updateActiveMember }) {
  // Form states initialized from active member must be defined before early returns
  const [formData, setFormData] = useState({
    name: member ? member.name : '',
    age: member ? member.age : 20,
    height: member ? member.height : 175,
    weight: member ? member.weight : 72,
    targetWeight: member ? member.targetWeight : 65,
    goal: member ? member.goal : 'Fat Loss',
    membershipPlan: member ? member.membershipPlan : 'VIP Monthly',
    gender: member ? (member.gender || "Male") : "Male"
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!member) return <div className="p-10 text-white">Select a member.</div>;


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' || name === 'height' || name === 'weight' || name === 'targetWeight'
        ? parseFloat(value) || 0
        : value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    updateActiveMember(m => {
      return {
        ...m,
        ...formData,
        // Also update recent activity
        recentActivity: [
          {
            id: `act-${Date.now()}`,
            date: "Today",
            detail: `Updated profile details (${formData.name})`,
            completed: true
          },
          ...m.recentActivity
        ]
      };
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const bmi = parseFloat((member.weight / ((member.height / 100) * (member.height / 100))).toFixed(1));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 max-w-7xl mx-auto space-y-8"
    >
      <Helmet>
        <title>{member.name}'s Profile Settings | FitCore</title>
        <meta name="description" content="View membership details, change statistics, and adjust targets." />
      </Helmet>

      {/* Header Profile Title */}
      <header className="flex items-center gap-4 bg-dark-card border border-gray-800 rounded-3xl p-6 shadow-md">
        <div className="bg-brand/10 p-3.5 rounded-2xl text-brand">
          <User size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-display uppercase tracking-wide">User Profile</h1>
          <p className="text-gray-400 text-sm">Manage personal information and goals</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Profile Card Display */}
        <section className="bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 shadow-lg flex flex-col items-center justify-between text-center min-h-[460px]">
          <div className="w-full flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
            <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Account overview</span>
            <span className="text-[10px] text-green-400 bg-green-500/10 px-2.5 py-0.5 border border-green-500/20 rounded-full font-bold uppercase tracking-wide">Active</span>
          </div>

          <div className="relative group my-4">
            <img 
              src={member.profilePhoto || "https://i.pravatar.cc/150"} 
              alt={member.name} 
              className="w-32 h-32 rounded-3xl object-cover border-4 border-gray-800 shadow-xl transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute -bottom-2 -right-2 bg-brand text-white p-2 rounded-xl shadow-lg border-2 border-dark cursor-pointer hover:bg-brand-hover transition-colors">
              <Camera size={16} />
            </div>
          </div>

          <div className="space-y-1">
            <h2 className="text-3xl font-display uppercase tracking-wider text-white">{member.name}</h2>
            <p className="text-brand text-xs font-semibold uppercase tracking-wider">{member.membershipPlan} Member</p>
            <p className="text-gray-500 text-[11px]">Joined FitCore: {member.joinDate}</p>
          </div>

          {/* Quick Metrics display */}
          <div className="grid grid-cols-2 gap-3.5 w-full mt-6">
            <div className="bg-black/30 border border-gray-800 p-3 rounded-2xl">
              <span className="text-[10px] text-gray-500 font-bold uppercase">Age</span>
              <div className="text-lg font-bold text-white mt-0.5">{member.age} yrs</div>
            </div>
            <div className="bg-black/30 border border-gray-800 p-3 rounded-2xl">
              <span className="text-[10px] text-gray-500 font-bold uppercase">Height</span>
              <div className="text-lg font-bold text-white mt-0.5">{member.height} cm</div>
            </div>
            <div className="bg-black/30 border border-gray-800 p-3 rounded-2xl">
              <span className="text-[10px] text-gray-500 font-bold uppercase">Weight</span>
              <div className="text-lg font-bold text-white mt-0.5">{member.weight} kg</div>
            </div>
            <div className="bg-black/30 border border-gray-800 p-3 rounded-2xl">
              <span className="text-[10px] text-gray-500 font-bold uppercase">BMI</span>
              <div className="text-lg font-bold text-white mt-0.5">{bmi}</div>
            </div>
          </div>

          <div className="w-full mt-6 pt-4 border-t border-gray-800 text-[11px] text-gray-500 flex items-center justify-center gap-1.5">
            <Sparkles size={14} className="text-brand" />
            <span>Goal: <strong className="text-white uppercase">{member.goal}</strong></span>
          </div>
        </section>

        {/* Profile Details Edit Form */}
        <section className="lg:col-span-2 bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2.5">
              <Settings className="text-brand animate-spin-slow" size={24} />
              <h2 className="text-xl font-display uppercase tracking-wide">Edit Specifications</h2>
            </div>

            <AnimatePresence>
              {savedSuccess && (
                <motion.span 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-xl font-semibold flex items-center gap-1"
                >
                  <Check size={14} /> Profile Saved!
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Gender</label>
                <select 
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Age (Years)</label>
                <input 
                  type="number" 
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Height (cm)</label>
                <input 
                  type="number" 
                  name="height"
                  value={formData.height}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Current Weight (kg)</label>
                <input 
                  type="number" 
                  step="0.1"
                  name="weight"
                  value={formData.weight}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Target Weight (kg)</label>
                <input 
                  type="number" 
                  step="0.1"
                  name="targetWeight"
                  value={formData.targetWeight}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Fitness Goal</label>
                <select 
                  name="goal"
                  value={formData.goal}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand"
                >
                  <option value="Fat Loss">Fat Loss</option>
                  <option value="Muscle Gain">Muscle Gain</option>
                  <option value="General Fitness">General Fitness</option>
                  <option value="Cardio Conditioning">Cardio Conditioning</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Membership Plan</label>
                <select 
                  name="membershipPlan"
                  value={formData.membershipPlan}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand"
                >
                  <option value="VIP Monthly">VIP Monthly</option>
                  <option value="Pro Annual">Pro Annual</option>
                  <option value="Monthly Flex">Monthly Flex</option>
                  <option value="Standard Trial">Standard Trial</option>
                </select>
              </div>

            </div>

            <div className="flex justify-end pt-4 border-t border-gray-800">
              <button 
                type="submit"
                className="bg-brand hover:bg-brand-hover text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-brand/20 text-sm"
              >
                Save spec parameters
              </button>
            </div>
          </form>
        </section>

      </div>
    </motion.div>
  );
}
