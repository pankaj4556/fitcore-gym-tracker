import { LayoutDashboard, Activity, Dumbbell, Utensils, User, Sun, Moon } from 'lucide-react';

export default function Navigation({ 
  currentScreen, 
  setCurrentScreen, 
  isDarkMode, 
  setIsDarkMode, 
  members, 
  selectedMemberId, 
  setSelectedMemberId 
}) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={22} /> },
    { id: 'progress', label: 'Progress', icon: <Activity size={22} /> },
    { id: 'workout', label: 'Workout', icon: <Dumbbell size={22} /> },
    { id: 'nutrition', label: 'Nutrition', icon: <Utensils size={22} /> },
    { id: 'profile', label: 'Profile', icon: <User size={22} /> },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 bg-dark-card h-screen fixed top-0 left-0 border-r border-gray-800 z-50 transition-colors duration-300">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-3xl text-brand font-display tracking-wider">FIT<span className="text-white">CORE</span></h1>
          <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mt-1">Personal Tracker</p>
        </div>

        {/* Profile Switcher / Indicator */}
        <div className="p-4 mx-4 my-4 bg-black/40 border border-gray-800 rounded-2xl flex flex-col gap-2">
          <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Active Profile</label>
          <select 
            value={selectedMemberId} 
            onChange={(e) => setSelectedMemberId(e.target.value)}
            className="w-full bg-dark text-white border border-gray-800 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-brand cursor-pointer"
          >
            {members.map(m => (
              <option key={m.id} value={m.id} className="bg-dark text-white">
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <nav className="flex-1 px-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentScreen(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300
                    ${currentScreen === item.id 
                      ? 'bg-brand text-white shadow-lg shadow-brand/20 font-semibold' 
                      : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'}`}
                >
                  {item.icon}
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom Panel with Theme Toggle */}
        <div className="p-4 border-t border-gray-800 flex flex-col gap-3">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-gray-800 bg-black/20 text-gray-400 hover:text-white transition-all duration-300"
          >
            <span className="text-xs font-semibold uppercase tracking-wider">
              {isDarkMode ? 'Dark Mode' : 'Light Mode'}
            </span>
            {isDarkMode ? <Moon size={18} className="text-brand" /> : <Sun size={18} className="text-orange-400" />}
          </button>
          
          <div className="text-[10px] text-gray-500 text-center uppercase tracking-widest font-bold">
            &copy; 2026 FitCore Gym
          </div>
        </div>
      </div>

      {/* Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-dark-card border-t border-gray-800 z-50 px-2 pb-safe pt-2 transition-colors duration-300">
        <ul className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setCurrentScreen(item.id)}
                className={`flex flex-col items-center justify-center w-full h-full p-2 transition-colors duration-300
                  ${currentScreen === item.id ? 'text-brand' : 'text-gray-400'}`}
              >
                {item.icon}
                <span className="text-[10px] mt-1 font-semibold">{item.label}</span>
              </button>
            </li>
          ))}
          {/* Quick theme toggler for mobile */}
          <li>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="flex flex-col items-center justify-center p-2 text-gray-400"
            >
              {isDarkMode ? <Moon size={22} className="text-brand" /> : <Sun size={22} className="text-orange-400" />}
              <span className="text-[10px] mt-1 font-semibold">Theme</span>
            </button>
          </li>
        </ul>
      </div>
    </>
  );
}

