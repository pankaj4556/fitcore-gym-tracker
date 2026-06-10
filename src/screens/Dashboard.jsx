import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  Flame, 
  Footprints, 
  Droplets, 
  Timer, 
  Moon, 
  Plus, 
  Minus, 
  Utensils, 
  Award, 
  CheckCircle,
  Activity,
  Trash2
} from 'lucide-react';

export default function Dashboard({ member, updateActiveMember }) {
  // Activity logger state must be defined before any early returns
  const [newActText, setNewActText] = useState('');

  if (!member) return <div className="p-10 text-white">Select a member.</div>;

  const { dailyStats, goals, meals, recentActivity } = member;


  const totalMealCalories = (meals.breakfast || 0) + (meals.lunch || 0) + (meals.dinner || 0) + (meals.snacks || 0);

  // Stats increment handlers
  const handleStatChange = (statKey, amount, min = 0, isFloat = false) => {
    updateActiveMember(m => {
      const stats = { ...m.dailyStats };
      let newVal = isFloat 
        ? parseFloat((stats[statKey] + amount).toFixed(1))
        : stats[statKey] + amount;
      stats[statKey] = Math.max(min, newVal);
      return { ...m, dailyStats: stats };
    });
  };

  // Quick increment wrapper
  const handleStepAdd = () => handleStatChange('steps', 1000);
  const handleWaterAdd = () => handleStatChange('water', 0.25, 0, true);
  const handleWorkoutTimeAdd = () => handleStatChange('workoutTime', 5);
  const handleCaloriesBurnedAdd = () => handleStatChange('caloriesBurned', 50);

  // Goal increment handler
  const handleGoalIncrement = (goalId) => {
    updateActiveMember(m => {
      const updatedGoals = m.goals.map(g => {
        if (g.id === goalId) {
          const nextVal = Math.min(g.target, parseFloat((g.current + (g.target / 10)).toFixed(1)));
          const nextPercent = Math.round((nextVal / g.target) * 100);
          return { ...g, current: nextVal, percent: nextPercent };
        }
        return g;
      });
      return { ...m, goals: updatedGoals };
    });
  };

  // Meal increment helper
  const handleMealCalorieChange = (mealKey, amount) => {
    updateActiveMember(m => {
      const updatedMeals = { ...m.meals };
      updatedMeals[mealKey] = Math.max(0, updatedMeals[mealKey] + amount);
      return { ...m, meals: updatedMeals };
    });
  };

  const handleAddActivity = (e) => {
    e.preventDefault();
    if (!newActText.trim()) return;
    
    updateActiveMember(m => {
      const newItem = {
        id: `act-${Date.now()}`,
        date: "Today",
        detail: newActText.trim(),
        completed: true
      };
      return {
        ...m,
        recentActivity: [newItem, ...m.recentActivity]
      };
    });
    setNewActText('');
  };

  const handleDeleteActivity = (id) => {
    updateActiveMember(m => {
      return {
        ...m,
        recentActivity: m.recentActivity.filter(act => act.id !== id)
      };
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 max-w-7xl mx-auto space-y-8"
    >
      <Helmet>
        <title>{member.name}'s Dashboard | FitCore Personal Tracker</title>
        <meta name="description" content="Manage your fitness, track steps, log water and sleep, and manage workout consistency." />
      </Helmet>

      {/* Top Banner Overview */}
      <header className="bg-gradient-to-r from-brand/20 via-brand/5 to-black border border-gray-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
        <div className="flex flex-col md:flex-row items-center gap-6 z-10">
          <img 
            src={member.profilePhoto || "https://i.pravatar.cc/150"} 
            alt={member.name} 
            className="w-20 h-20 rounded-2xl object-cover border-4 border-gray-800 shadow-lg"
          />
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-display tracking-wider uppercase">👋 Welcome {member.name}</h1>
            <p className="text-gray-400 text-sm mt-1">Keep crushing your fitness goals. Consistency is key!</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-3">
              <span className="bg-brand/10 border border-brand/20 text-brand text-xs font-semibold px-3 py-1 rounded-full">
                ⚖️ Weight: {member.weight} kg (Target: {member.targetWeight} kg)
              </span>
              <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">
                💧 Water: {dailyStats.water}L / {dailyStats.waterTarget}L
              </span>
              <span className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-3 py-1 rounded-full">
                👣 Steps: {dailyStats.steps} / {dailyStats.stepsTarget}
              </span>
            </div>
          </div>
        </div>
        
        {/* Dynamic BMI Summary */}
        <div className="z-10 bg-dark-card border border-gray-800 px-6 py-4 rounded-2xl text-center min-w-[160px] shadow-md">
          <div className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Goal</div>
          <div className="font-display text-2xl text-brand uppercase mt-0.5">{member.goal}</div>
          <div className="text-xs text-gray-400 mt-1">
            Need to lose: <span className="font-bold text-white">{Math.max(0, member.weight - member.targetWeight)} kg</span>
          </div>
        </div>
      </header>

      {/* Main Grid: 5 Progress Cards */}
      <section className="space-y-4">
        <h2 className="text-2xl font-display uppercase tracking-wide">Progress Cards</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Card 1: Calories Burned */}
          <div className="bg-dark-card border border-gray-800 hover:border-brand/40 transition-all duration-300 rounded-2xl p-5 flex flex-col justify-between shadow-md group">
            <div className="flex justify-between items-start">
              <div className="bg-orange-500/10 p-2.5 rounded-xl text-orange-500 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                <Flame size={20} />
              </div>
              <span className="text-[11px] font-semibold text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">↑ 10%</span>
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold font-sans text-white">{dailyStats.caloriesBurned} kcal</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">Calories Burned</div>
            </div>
            <div className="mt-4 flex gap-1">
              <button 
                onClick={handleCaloriesBurnedAdd}
                className="w-full bg-orange-500/10 hover:bg-orange-500 hover:text-white text-orange-400 text-xs font-bold py-1.5 rounded-lg transition-all flex items-center justify-center gap-1"
              >
                <Plus size={12} /> 50 kcal
              </button>
            </div>
          </div>

          {/* Card 2: Steps Walked */}
          <div className="bg-dark-card border border-gray-800 hover:border-brand/40 transition-all duration-300 rounded-2xl p-5 flex flex-col justify-between shadow-md group">
            <div className="flex justify-between items-start">
              <div className="bg-green-500/10 p-2.5 rounded-xl text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors duration-300">
                <Footprints size={20} />
              </div>
              <span className="text-[11px] font-semibold text-gray-400">Target: {dailyStats.stepsTarget}</span>
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold font-sans text-white">{dailyStats.steps.toLocaleString()}</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">Steps Walked</div>
              {/* Progress bar miniature */}
              <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-green-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, (dailyStats.steps / dailyStats.stepsTarget) * 100)}%` }}
                ></div>
              </div>
            </div>
            <div className="mt-4 flex gap-1">
              <button 
                onClick={handleStepAdd}
                className="w-full bg-green-500/10 hover:bg-green-500 hover:text-white text-green-400 text-xs font-bold py-1.5 rounded-lg transition-all flex items-center justify-center gap-1"
              >
                <Plus size={12} /> 1k Steps
              </button>
            </div>
          </div>

          {/* Card 3: Water Intake */}
          <div className="bg-dark-card border border-gray-800 hover:border-brand/40 transition-all duration-300 rounded-2xl p-5 flex flex-col justify-between shadow-md group">
            <div className="flex justify-between items-start">
              <div className="bg-blue-500/10 p-2.5 rounded-xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                <Droplets size={20} />
              </div>
              <span className="text-[11px] font-semibold text-gray-400">Target: {dailyStats.waterTarget}L</span>
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold font-sans text-white">{dailyStats.water} L</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">Water Intake</div>
              <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-blue-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, (dailyStats.water / dailyStats.waterTarget) * 100)}%` }}
                ></div>
              </div>
            </div>
            <div className="mt-4 flex gap-1">
              <button 
                onClick={handleWaterAdd}
                className="w-full bg-blue-500/10 hover:bg-blue-500 hover:text-white text-blue-400 text-xs font-bold py-1.5 rounded-lg transition-all flex items-center justify-center gap-1"
              >
                <Plus size={12} /> 250 ml
              </button>
            </div>
          </div>

          {/* Card 4: Workout Time */}
          <div className="bg-dark-card border border-gray-800 hover:border-brand/40 transition-all duration-300 rounded-2xl p-5 flex flex-col justify-between shadow-md group">
            <div className="flex justify-between items-start">
              <div className="bg-purple-500/10 p-2.5 rounded-xl text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
                <Timer size={20} />
              </div>
              <span className="text-[11px] font-semibold text-gray-400">Target: {dailyStats.workoutTarget}m</span>
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold font-sans text-white">{dailyStats.workoutTime} min</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">Workout Time</div>
              <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-purple-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, (dailyStats.workoutTime / dailyStats.workoutTarget) * 100)}%` }}
                ></div>
              </div>
            </div>
            <div className="mt-4 flex gap-1">
              <button 
                onClick={handleWorkoutTimeAdd}
                className="w-full bg-purple-500/10 hover:bg-purple-500 hover:text-white text-purple-400 text-xs font-bold py-1.5 rounded-lg transition-all flex items-center justify-center gap-1"
              >
                <Plus size={12} /> 5 min
              </button>
            </div>
          </div>

          {/* Card 5: Sleep Hours */}
          <div className="bg-dark-card border border-gray-800 hover:border-brand/40 transition-all duration-300 rounded-2xl p-5 flex flex-col justify-between shadow-md group">
            <div className="flex justify-between items-start">
              <div className="bg-yellow-500/10 p-2.5 rounded-xl text-yellow-500 group-hover:bg-yellow-500 group-hover:text-white transition-colors duration-300">
                <Moon size={20} />
              </div>
              <span className="text-[11px] font-semibold text-gray-400">Target: {dailyStats.sleepTarget}h</span>
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold font-sans text-white">{dailyStats.sleep} hrs</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">Sleep Logged</div>
              <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-yellow-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, (dailyStats.sleep / dailyStats.sleepTarget) * 100)}%` }}
                ></div>
              </div>
            </div>
            <div className="mt-4 flex gap-1">
              <button 
                onClick={() => handleStatChange('sleep', 0.5, 0, true)}
                className="flex-1 bg-yellow-500/10 hover:bg-yellow-500 hover:text-white text-yellow-500 text-xs font-bold py-1 rounded-lg transition-all"
              >
                +0.5h
              </button>
              <button 
                onClick={() => handleStatChange('sleep', -0.5, 0, true)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs font-bold py-1 rounded-lg transition-all"
              >
                -0.5h
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Second Row: Goal Tracker & Meal Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Goals Tracker */}
        <section className="bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Award className="text-brand" size={24} />
              <h2 className="text-xl font-display uppercase tracking-wide">Goal Tracker</h2>
            </div>
            
            <div className="space-y-6">
              {goals.map(g => (
                <div key={g.id} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-white">{g.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400 font-medium">
                        {g.current} / {g.target} {g.unit}
                      </span>
                      <span className="text-brand font-bold bg-brand/10 px-2 py-0.5 rounded-lg text-xs">
                        {g.percent}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-800 h-3.5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${g.percent}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="bg-gradient-to-r from-orange-600 to-brand h-full rounded-full"
                      />
                    </div>
                    
                    <button 
                      onClick={() => handleGoalIncrement(g.id)}
                      disabled={g.current >= g.target}
                      className="bg-brand/10 hover:bg-brand disabled:bg-gray-800 text-brand disabled:text-gray-600 hover:text-white p-1 rounded-lg transition-all"
                      title="Update goal progress"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-8 text-xs text-gray-500 bg-black/20 border border-gray-800 rounded-xl p-3.5 flex items-start gap-2.5">
            <CheckCircle className="text-brand shrink-0 mt-0.5" size={16} />
            <p>Tapping the plus button increments the selected goal value by 10%. Complete goals to collect badges!</p>
          </div>
        </section>

        {/* Right Column: Meal Tracker */}
        <section className="bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2.5">
                <Utensils className="text-brand" size={24} />
                <h2 className="text-xl font-display uppercase tracking-wide">Meal Tracker</h2>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold font-sans text-white">{totalMealCalories} kcal</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Today's Intake</div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Breakfast', key: 'breakfast', color: 'border-orange-500/20' },
                { label: 'Lunch', key: 'lunch', color: 'border-blue-500/20' },
                { label: 'Dinner', key: 'dinner', color: 'border-green-500/20' },
                { label: 'Snacks', key: 'snacks', color: 'border-purple-500/20' },
              ].map(m => (
                <div 
                  key={m.key} 
                  className={`flex items-center justify-between p-3 border ${m.color} bg-black/20 rounded-xl`}
                >
                  <div>
                    <h3 className="font-semibold text-white text-sm">{m.label}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{meals[m.key] || 0} kcal</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button 
                      onClick={() => handleMealCalorieChange(m.key, -50)}
                      className="bg-gray-800 hover:bg-gray-700 text-gray-300 p-1.5 rounded-lg transition-all"
                    >
                      <Minus size={14} />
                    </button>
                    <button 
                      onClick={() => handleMealCalorieChange(m.key, 50)}
                      className="bg-brand/10 hover:bg-brand text-brand hover:text-white p-1.5 rounded-lg transition-all"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-6 border-t border-gray-800 pt-4 flex justify-between items-center text-xs">
            <span className="text-gray-400 font-semibold uppercase tracking-wider">Estimated target budget:</span>
            <span className="font-bold text-white">2,200 kcal</span>
          </div>
        </section>

      </div>

      {/* Third Row: Recent Activity Log */}
      <section className="bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-2.5">
            <Activity className="text-brand" size={24} />
            <h2 className="text-xl font-display uppercase tracking-wide">Activity History</h2>
          </div>
          
          {/* Quick Add Log Form */}
          <form onSubmit={handleAddActivity} className="flex gap-2 w-full sm:w-auto">
            <input 
              type="text" 
              placeholder="Log steps, workout details..."
              value={newActText}
              onChange={(e) => setNewActText(e.target.value)}
              className="bg-black border border-gray-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand w-full sm:w-64"
            />
            <button 
              type="submit"
              className="bg-brand hover:bg-brand-hover text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 shrink-0"
            >
              <Plus size={16} /> Log
            </button>
          </form>
        </div>

        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {recentActivity.map(act => (
              <motion.div 
                key={act.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex items-center justify-between p-4 bg-black/25 border border-gray-800 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand"></div>
                  <div>
                    <p className="text-white text-sm font-medium">{act.detail}</p>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{act.date}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleDeleteActivity(act.id)}
                  className="text-gray-500 hover:text-red-500 p-1 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {recentActivity.length === 0 && (
            <div className="text-center py-6 text-gray-500 text-sm">No activity recorded for today.</div>
          )}
        </div>
      </section>

    </motion.div>
  );
}

