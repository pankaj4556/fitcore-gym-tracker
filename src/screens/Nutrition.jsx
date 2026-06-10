import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Utensils, Droplet, Plus, Sparkles, Scale } from 'lucide-react';

export default function Nutrition({ member, updateActiveMember }) {
  // Local state for adding meal item must be declared before early returns
  const [mealCategory, setMealCategory] = useState('breakfast');
  const [customFood, setCustomFood] = useState('');
  const [customCals, setCustomCals] = useState('');

  if (!member) return <div className="p-10 text-white">Select a member.</div>;

  const { dailyStats, meals } = member;

  const targetCalories = 2200;
  const consumedCalories = (meals.breakfast || 0) + (meals.lunch || 0) + (meals.dinner || 0) + (meals.snacks || 0);
  const remainingCalories = Math.max(0, targetCalories - consumedCalories);
  const caloriePercent = Math.min(100, Math.round((consumedCalories / targetCalories) * 100));

  // Circular progress dimensions
  const radius = 80;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (caloriePercent / 100) * circumference;

  // Macros calculation (estimates for visuals)
  const proteinGoal = 135; // g
  const carbsGoal = 250; // g
  const fatGoal = 70; // g

  const proteinCurrent = Math.round((consumedCalories * 0.3) / 4);
  const carbsCurrent = Math.round((consumedCalories * 0.45) / 4);
  const fatCurrent = Math.round((consumedCalories * 0.25) / 9);

  const handleAddMealCalories = (e) => {
    e.preventDefault();
    if (!customFood || !customCals) return;

    const calVal = parseInt(customCals);
    if (isNaN(calVal)) return;

    updateActiveMember(m => {
      const updatedMeals = { ...m.meals };
      updatedMeals[mealCategory] = (updatedMeals[mealCategory] || 0) + calVal;

      const updatedActivity = [
        {
          id: `act-${Date.now()}`,
          date: "Today",
          detail: `Logged ${customFood} (${calVal} kcal) for ${mealCategory}`,
          completed: true
        },
        ...m.recentActivity
      ];

      return {
        ...m,
        meals: updatedMeals,
        recentActivity: updatedActivity
      };
    });

    setCustomFood('');
    setCustomCals('');
  };

  const handleResetMeals = () => {
    updateActiveMember(m => {
      return {
        ...m,
        meals: { breakfast: 0, lunch: 0, dinner: 0, snacks: 0 }
      };
    });
  };

  const handleWaterIncrement = (amount) => {
    updateActiveMember(m => {
      const stats = { ...m.dailyStats };
      stats.water = parseFloat(Math.min(stats.waterTarget + 1.0, Math.max(0, stats.water + amount)).toFixed(2));
      return { ...m, dailyStats: stats };
    });
  };

  const waterPercent = Math.min(100, Math.round((dailyStats.water / dailyStats.waterTarget) * 100));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 max-w-7xl mx-auto space-y-8"
    >
      <Helmet>
        <title>{member.name}'s Nutrition & Diet | FitCore</title>
        <meta name="description" content="Log foods, calculate daily calories, and track hydration levels dynamically." />
      </Helmet>

      {/* Grid: Calorie Ring & Water Glass */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Calorie Ring Summary */}
        <section className="bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 shadow-lg flex flex-col items-center justify-between text-center relative overflow-hidden">
          <div className="w-full flex items-center gap-2.5 justify-start border-b border-gray-800 pb-4 mb-4">
            <Utensils className="text-brand" size={22} />
            <h2 className="text-lg font-display uppercase tracking-wider text-white">Calorie Budget</h2>
          </div>

          <div className="relative flex items-center justify-center my-6">
            <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
              <circle
                stroke="rgba(255, 77, 0, 0.08)"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              <motion.circle
                stroke="#FF4D00"
                fill="transparent"
                strokeWidth={stroke}
                strokeDasharray={circumference + ' ' + circumference}
                style={{ strokeDashoffset }}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                className="transition-all duration-1000 ease-out"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col justify-center items-center">
              <span className="text-3xl font-display text-white">{consumedCalories}</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">KCAL EATEN</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 w-full mt-4 text-center">
            <div className="bg-black/30 border border-gray-800 p-2 rounded-xl">
              <div className="text-xs text-gray-500 font-bold uppercase">Goal</div>
              <div className="text-sm font-bold text-white mt-0.5">{targetCalories}</div>
            </div>
            <div className="bg-black/30 border border-gray-800 p-2 rounded-xl">
              <div className="text-xs text-gray-500 font-bold uppercase">Eaten</div>
              <div className="text-sm font-bold text-brand mt-0.5">{consumedCalories}</div>
            </div>
            <div className="bg-black/30 border border-gray-800 p-2 rounded-xl">
              <div className="text-xs text-gray-500 font-bold uppercase">Left</div>
              <div className="text-sm font-bold text-green-400 mt-0.5">{remainingCalories}</div>
            </div>
          </div>
        </section>

        {/* Macros Distribution */}
        <section className="bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 shadow-lg flex flex-col justify-between">
          <div className="w-full flex items-center gap-2.5 justify-start border-b border-gray-800 pb-4 mb-4">
            <Scale className="text-brand" size={22} />
            <h2 className="text-lg font-display uppercase tracking-wider text-white">Daily Macronutrients</h2>
          </div>

          <div className="space-y-4 my-auto">
            {/* Protein */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-gray-300">🍗 Protein</span>
                <span className="font-bold text-white">{proteinCurrent}g / {proteinGoal}g</span>
              </div>
              <div className="w-full bg-gray-800 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-brand h-full rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, (proteinCurrent / proteinGoal) * 100)}%` }}
                />
              </div>
            </div>

            {/* Carbs */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-gray-300">🍞 Carbohydrates</span>
                <span className="font-bold text-white">{carbsCurrent}g / {carbsGoal}g</span>
              </div>
              <div className="w-full bg-gray-800 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-yellow-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, (carbsCurrent / carbsGoal) * 100)}%` }}
                />
              </div>
            </div>

            {/* Fats */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-gray-300">🥑 Fats</span>
                <span className="font-bold text-white">{fatCurrent}g / {fatGoal}g</span>
              </div>
              <div className="w-full bg-gray-800 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-400 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, (fatCurrent / fatGoal) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="text-[10px] text-gray-500 leading-relaxed mt-4">
            Macro splits are automatically calculated at 30% Protein, 45% Carbs, and 25% Fat of logged calories.
          </div>
        </section>

        {/* Water Hydration Glass */}
        <section className="bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 shadow-lg flex flex-col justify-between items-center">
          <div className="w-full flex items-center gap-2.5 justify-start border-b border-gray-800 pb-4 mb-4">
            <Droplet className="text-blue-500 animate-pulse" size={22} />
            <h2 className="text-lg font-display uppercase tracking-wider text-white">Hydration Tracker</h2>
          </div>

          {/* Wave Fills glass container */}
          <div className="relative w-28 h-44 bg-black/40 border-4 border-gray-800 rounded-b-3xl rounded-t-lg overflow-hidden flex items-end shadow-inner my-2">
            {/* Water Wave Fill */}
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: `${waterPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="bg-gradient-to-t from-blue-600/90 to-blue-400/80 w-full relative"
            >
              {/* Wave ripples */}
              <div className="absolute -top-2 left-0 w-full h-2.5 bg-blue-300/30 animate-pulse rounded-t-full"></div>
            </motion.div>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-display text-white">{dailyStats.water}L</span>
              <span className="text-[9px] text-gray-400 font-bold tracking-widest uppercase">of {dailyStats.waterTarget}L Target</span>
            </div>
          </div>

          <div className="flex gap-2 w-full mt-4">
            <button 
              onClick={() => handleWaterIncrement(0.25)}
              className="flex-1 bg-blue-500/10 hover:bg-blue-500 hover:text-white border border-blue-500/20 text-blue-400 font-semibold text-xs py-2 rounded-xl transition-all"
            >
              + 250ml
            </button>
            <button 
              onClick={() => handleWaterIncrement(0.5)}
              className="flex-1 bg-blue-500/15 hover:bg-blue-500 hover:text-white border border-blue-500/30 text-blue-400 font-semibold text-xs py-2 rounded-xl transition-all"
            >
              + 500ml
            </button>
            <button 
              onClick={() => handleWaterIncrement(-dailyStats.water)}
              className="bg-gray-800 hover:bg-gray-700 text-gray-500 hover:text-white p-2 rounded-xl transition-colors"
              title="Reset today's water"
            >
              Reset
            </button>
          </div>
        </section>

      </div>

      {/* Add Meals Form & Detailed Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Log Meal Form */}
        <section className="bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 shadow-lg lg:col-span-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Plus className="text-brand" size={24} />
              <h2 className="text-xl font-display uppercase tracking-wide">Log Food Item</h2>
            </div>

            <form onSubmit={handleAddMealCalories} className="space-y-4">
              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Category</label>
                <select 
                  value={mealCategory} 
                  onChange={e => setMealCategory(e.target.value)}
                  className="w-full bg-black border border-gray-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand"
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="dinner">Dinner</option>
                  <option value="snacks">Snacks</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Food / Meal Name</label>
                <input 
                  type="text" 
                  placeholder="e.g., Oatmeal with Berries"
                  value={customFood}
                  onChange={e => setCustomFood(e.target.value)}
                  className="w-full bg-black border border-gray-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block mb-1.5">Calories (kcal)</label>
                <input 
                  type="number" 
                  placeholder="e.g., 350"
                  value={customCals}
                  onChange={e => setCustomCals(e.target.value)}
                  className="w-full bg-black border border-gray-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand"
                  required
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-brand hover:bg-brand-hover text-white py-2.5 rounded-xl font-semibold transition-colors text-sm"
              >
                Log Calories
              </button>
            </form>
          </div>

          <button 
            onClick={handleResetMeals}
            className="w-full border border-red-500/30 hover:bg-red-500/10 text-red-500 text-xs font-semibold py-2 rounded-xl mt-6 transition-colors"
          >
            Reset All Calories
          </button>
        </section>

        {/* Detailed Breakdown Panels */}
        <section className="bg-dark-card border border-gray-800 rounded-3xl p-6 md:p-8 shadow-lg lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5 mb-2">
            <Utensils className="text-brand" size={24} />
            <h2 className="text-xl font-display uppercase tracking-wide">Calories Logged By Category</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Breakfast', key: 'breakfast', time: 'Morning', desc: 'Aim for high protein/complex carbs', color: 'border-orange-500/20' },
              { label: 'Lunch', key: 'lunch', time: 'Mid-day', desc: 'Balanced nutrition & clean fuel', color: 'border-blue-500/20' },
              { label: 'Dinner', key: 'dinner', time: 'Evening', desc: 'Lighter meals, muscle repair nutrition', color: 'border-green-500/20' },
              { label: 'Snacks', key: 'snacks', time: 'Throughout day', desc: 'Fruits, nuts, shakes & micro logs', color: 'border-purple-500/20' },
            ].map(m => (
              <div 
                key={m.key} 
                className={`p-4 border ${m.color} bg-black/25 rounded-2xl flex justify-between items-center`}
              >
                <div>
                  <h4 className="font-semibold text-white text-sm">{m.label}</h4>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{m.time}</span>
                  <p className="text-[11px] text-gray-400 mt-1 font-medium">{m.desc}</p>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-bold text-white font-sans">{meals[m.key] || 0} kcal</div>
                  <span className="text-[9px] text-brand uppercase font-bold tracking-widest">Logged</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-xs text-gray-500 bg-black/20 border border-gray-800 rounded-xl p-4 flex items-start gap-2.5 mt-2">
            <Sparkles className="text-brand shrink-0 mt-0.5" size={16} />
            <p>Every time you log a meal item, it contributes to your dashboard stats, macro totals, and calorie goal computations. Food summaries can be viewed in the feed timeline.</p>
          </div>
        </section>

      </div>
    </motion.div>
  );
}
