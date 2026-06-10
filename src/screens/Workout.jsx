import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Calendar, CheckCircle2, Circle, Plus, Trash2, Dumbbell, Sparkles } from 'lucide-react';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const EXERCISE_SUGGESTIONS = {
  Chest: ["Bench Press", "Incline Dumbbell Press", "Chest Flys", "Push-ups", "Dips"],
  Back: ["Pull-ups", "Barbell Rows", "Lat Pulldown", "Deadlifts", "Seated Cable Rows"],
  Legs: ["Squats", "Leg Press", "Lunges", "Leg Extensions", "Calf Raises"],
  Cardio: ["Treadmill Run", "Cycling", "Rowing Machine", "Jump Rope", "Elliptical"],
  Shoulders: ["Overhead Press", "Lateral Raises", "Front Raises", "Face Pulls"],
  Core: ["Planks", "Russian Twists", "Crunches", "Leg Raises"],
  Rest: ["Yoga", "Light Stretching", "Mobility Work"]
};

export default function Workout({ member, updateActiveMember }) {
  const [activeDay, setActiveDay] = useState('monday');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newExName, setNewExName] = useState('');
  const [newExSets, setNewExSets] = useState(3);
  const [newExReps, setNewExReps] = useState(10);
  const [newExWeight, setNewExWeight] = useState(0);

  if (!member) return <div className="p-10 text-white">Select a member.</div>;

  const { workoutPlan } = member;


  const currentPlan = workoutPlan[activeDay] || { focus: "Rest", completed: false, exercises: [] };

  const toggleExercise = (exIndex) => {
    updateActiveMember(m => {
      const plan = { ...m.workoutPlan };
      const dayPlan = { ...plan[activeDay] };
      const exercises = dayPlan.exercises.map((ex, i) => {
        if (i === exIndex) {
          return { ...ex, done: !ex.done };
        }
        return ex;
      });
      dayPlan.exercises = exercises;
      plan[activeDay] = dayPlan;
      return { ...m, workoutPlan: plan };
    });
  };

  const removeExercise = (exIndex) => {
    updateActiveMember(m => {
      const plan = { ...m.workoutPlan };
      const dayPlan = { ...plan[activeDay] };
      dayPlan.exercises = dayPlan.exercises.filter((_, i) => i !== exIndex);
      plan[activeDay] = dayPlan;
      return { ...m, workoutPlan: plan };
    });
  };

  const addExercise = (e) => {
    e.preventDefault();
    if (!newExName.trim()) return;

    updateActiveMember(m => {
      const plan = { ...m.workoutPlan };
      const dayPlan = { ...plan[activeDay] };
      const newEx = {
        name: newExName.trim(),
        sets: parseInt(newExSets) || 3,
        reps: parseInt(newExReps) || 10,
        weight: parseFloat(newExWeight) || 0,
        done: false
      };
      dayPlan.exercises = [...dayPlan.exercises, newEx];
      plan[activeDay] = dayPlan;
      return { ...m, workoutPlan: plan };
    });

    setNewExName('');
    setNewExSets(3);
    setNewExReps(10);
    setNewExWeight(0);
    setShowAddForm(false);
  };

  const toggleWorkoutCompleted = () => {
    const nextCompleted = !currentPlan.completed;

    updateActiveMember(m => {
      const plan = { ...m.workoutPlan };
      plan[activeDay] = { ...plan[activeDay], completed: nextCompleted };

      // Dynamically update stats if completing
      const stats = { ...m.dailyStats };
      let updatedActivity = [...m.recentActivity];

      if (nextCompleted) {
        stats.workoutTime = Math.min(120, stats.workoutTime + 45); // add 45 minutes
        stats.caloriesBurned = stats.caloriesBurned + 250; // burn 250 calories
        
        // Add log entry
        const logId = `act-${Date.now()}`;
        updatedActivity = [
          { 
            id: logId, 
            date: "Today", 
            detail: `Completed ${currentPlan.focus} Workout (${stats.workoutTime}m total today)`, 
            completed: true 
          },
          ...updatedActivity
        ];
      } else {
        // deduct if checking off
        stats.workoutTime = Math.max(0, stats.workoutTime - 45);
        stats.caloriesBurned = Math.max(0, stats.caloriesBurned - 250);
        updatedActivity = updatedActivity.filter(
          act => !act.detail.includes(`Completed ${currentPlan.focus} Workout`)
        );
      }

      return {
        ...m,
        workoutPlan: plan,
        dailyStats: stats,
        recentActivity: updatedActivity
      };
    });
  };

  const suggestions = EXERCISE_SUGGESTIONS[currentPlan.focus] || EXERCISE_SUGGESTIONS.Rest;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 max-w-7xl mx-auto space-y-8"
    >
      <Helmet>
        <title>{member.name}'s Workout Plan | FitCore</title>
        <meta name="description" content="View weekly muscle split, complete exercises, and add custom tasks." />
      </Helmet>

      {/* Header Profile Info */}
      <header className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-dark-card border border-gray-800 rounded-3xl p-6 shadow-md">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="bg-brand/10 p-3.5 rounded-2xl text-brand">
            <Dumbbell size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-display uppercase tracking-wide">Workout Schedule</h1>
            <p className="text-gray-400 text-sm">Organize and complete daily exercises</p>
          </div>
        </div>
        
        <div className="text-center bg-black/40 border border-gray-800 rounded-2xl px-5 py-3 min-w-[140px]">
          <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">Streak</div>
          <div className="text-3xl font-display text-brand mt-0.5">🔥 12 Days</div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left column: Days of the week list */}
        <div className="lg:col-span-1 space-y-2.5">
          {DAYS.map((day) => {
            const dayPlan = workoutPlan[day] || { focus: "Rest", completed: false, exercises: [] };
            const isTodayActive = activeDay === day;
            
            return (
              <button
                key={day}
                onClick={() => { setActiveDay(day); setShowAddForm(false); }}
                className={`w-full text-left px-4 py-3 rounded-2xl capitalize font-semibold transition-all duration-300 flex items-center justify-between
                  ${isTodayActive 
                    ? 'bg-brand text-white shadow-lg shadow-brand/20' 
                    : 'bg-dark-card border border-gray-800 text-gray-400 hover:border-brand/30 hover:text-white'}`}
              >
                <div>
                  <div className="text-sm">{day}</div>
                  <span className={`text-[10px] uppercase font-bold tracking-widest ${isTodayActive ? 'text-white/80' : 'text-gray-500'}`}>
                    {dayPlan.focus}
                  </span>
                </div>
                
                {dayPlan.completed ? (
                  <CheckCircle2 size={18} className={isTodayActive ? "text-white" : "text-green-500"} />
                ) : dayPlan.exercises.length > 0 && dayPlan.exercises.every(e => e.done) ? (
                  <CheckCircle2 size={18} className="text-gray-500" />
                ) : (
                  <Circle size={18} className="opacity-30" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right column: Day Exercise Details */}
        <section className="lg:col-span-3 bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 shadow-lg flex flex-col justify-between min-h-[480px]">
          <div>
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-800 pb-5 mb-6">
              <div>
                <h3 className="text-3xl font-display uppercase tracking-wide capitalize text-white flex items-center gap-2">
                  {activeDay}
                  <span className="text-xs bg-brand/10 border border-brand/20 text-brand px-2.5 py-0.5 rounded-full font-sans font-semibold normal-case">
                    Focus: {currentPlan.focus}
                  </span>
                </h3>
                <p className="text-gray-400 text-xs mt-1">Check off exercises as you perform them.</p>
              </div>

              {/* Complete Workout / Add buttons */}
              <div className="flex gap-2.5 w-full sm:w-auto">
                <button
                  onClick={toggleWorkoutCompleted}
                  className={`w-full sm:w-auto px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-1.5 border
                    ${currentPlan.completed 
                      ? 'bg-green-500/15 border-green-500/20 text-green-400 hover:bg-green-500/25' 
                      : 'bg-brand border-brand hover:bg-brand-hover text-white'}`}
                >
                  <CheckCircle2 size={16} />
                  {currentPlan.completed ? "Workout Completed!" : "Complete Workout"}
                </button>

                <button 
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus size={16} /> Add
                </button>
              </div>
            </header>

            {/* Suggestions & Add exercise form */}
            <AnimatePresence>
              {showAddForm && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden border border-gray-800 bg-black/40 rounded-2xl p-4 mb-6 shadow-inner space-y-4"
                >
                  {/* Suggestions list */}
                  {suggestions.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Suggested exercises:</span>
                      <div className="flex flex-wrap gap-2">
                        {suggestions.map((sug, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              setNewExName(sug);
                            }}
                            className="bg-dark border border-gray-800 text-gray-300 hover:border-brand/40 text-xs px-2.5 py-1 rounded-full transition-colors"
                          >
                            {sug}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add form fields */}
                  <form onSubmit={addExercise} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div className="sm:col-span-2">
                      <input 
                        type="text" 
                        placeholder="Exercise name"
                        value={newExName}
                        onChange={e => setNewExName(e.target.value)}
                        className="w-full bg-black border border-gray-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand"
                      />
                    </div>
                    <div>
                      <input 
                        type="number" 
                        placeholder="Sets"
                        value={newExSets}
                        onChange={e => setNewExSets(e.target.value)}
                        className="w-full bg-black border border-gray-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand"
                      />
                    </div>
                    <div>
                      <input 
                        type="number" 
                        placeholder="Reps"
                        value={newExReps}
                        onChange={e => setNewExReps(e.target.value)}
                        className="w-full bg-black border border-gray-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand"
                      />
                    </div>
                    <div>
                      <input 
                        type="number" 
                        placeholder="Weight (kg)"
                        value={newExWeight}
                        onChange={e => setNewExWeight(e.target.value)}
                        className="w-full bg-black border border-gray-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand"
                      />
                    </div>
                    <div className="sm:col-span-4 flex justify-end gap-2">
                      <button 
                        type="button" 
                        onClick={() => setShowAddForm(false)}
                        className="text-gray-400 hover:text-white text-xs font-semibold px-4 py-1.5 rounded-lg"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="bg-brand hover:bg-brand-hover text-white text-xs font-semibold px-4 py-1.5 rounded-lg"
                      >
                        Add Exercise
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Exercises List */}
            <div className="space-y-3">
              {currentPlan.exercises.map((ex, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-center justify-between p-4 border rounded-2xl transition-all duration-300
                    ${ex.done 
                      ? 'border-green-500/20 bg-green-500/5' 
                      : 'border-gray-800 bg-black/20 hover:border-gray-700'}`}
                >
                  <div className="flex items-center gap-3.5">
                    <button 
                      onClick={() => toggleExercise(idx)}
                      className="focus:outline-none transition-transform hover:scale-110 text-gray-500 hover:text-brand"
                    >
                      {ex.done ? (
                        <CheckCircle2 size={24} className="text-green-500" />
                      ) : (
                        <Circle size={24} className="opacity-40" />
                      )}
                    </button>
                    <div>
                      <h4 className={`font-semibold text-sm ${ex.done ? 'text-gray-500 line-through' : 'text-white'}`}>
                        {ex.name}
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {ex.sets} Sets &times; {ex.reps} Reps {ex.weight > 0 ? `• ${ex.weight} kg` : ''}
                      </p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => removeExercise(idx)}
                    className="text-gray-500 hover:text-red-500 p-1.5 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              {currentPlan.exercises.length === 0 && (
                <div className="text-center py-12 bg-black/10 border border-gray-800 rounded-3xl flex flex-col items-center">
                  <Sparkles size={40} className="text-gray-600 mb-3 opacity-30" />
                  <h4 className="text-sm font-semibold text-gray-400">Rest day or no exercises logged</h4>
                  <p className="text-xs text-gray-500 mt-1">Click the Add button to include exercises for {activeDay}.</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 border-t border-gray-800 pt-4 text-[11px] text-gray-500 flex items-center gap-1.5">
            <Calendar size={14} className="text-brand" />
            <span>Clicking "Complete Workout" updates your streak, daily activity log, and estimated calories burned.</span>
          </div>
        </section>

      </div>
    </motion.div>
  );
}
