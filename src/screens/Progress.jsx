import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { Scale, Target, Activity, Calendar, Sparkles, TrendingDown, Plus } from 'lucide-react';

export default function Progress({ member, updateActiveMember }) {
  const [newWeight, setNewWeight] = useState('');
  const [newWeek, setNewWeek] = useState('');

  if (!member) return <div className="p-10 text-white">Select a member.</div>;


  // Calculations
  const currentWeight = member.weight;
  const targetWeight = member.targetWeight;
  const initialWeight = member.weightHistory.length > 0 ? member.weightHistory[0].weight : currentWeight;
  const weightLost = initialWeight - currentWeight;
  
  // BMI calculation: weight (kg) / height (m)^2
  const heightInMeters = member.height / 100;
  const bmi = parseFloat((currentWeight / (heightInMeters * heightInMeters)).toFixed(1));

  const getBMICategory = (val) => {
    if (val < 18.5) return { text: "Underweight", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" };
    if (val < 25) return { text: "Normal Weight", color: "text-green-400 bg-green-500/10 border-green-500/20" };
    if (val < 30) return { text: "Overweight", color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20" };
    return { text: "Obese", color: "text-red-400 bg-red-500/10 border-red-500/20" };
  };

  const bmiCat = getBMICategory(bmi);

  // Calorie Burned Mock Data (Tailored for member)
  const caloriesBurnedData = [
    { name: 'Mon', calories: member.dailyStats.caloriesBurned - 50 },
    { name: 'Tue', calories: member.dailyStats.caloriesBurned + 100 },
    { name: 'Wed', calories: member.dailyStats.caloriesBurned - 120 },
    { name: 'Thu', calories: member.dailyStats.caloriesBurned + 80 },
    { name: 'Fri', calories: member.dailyStats.caloriesBurned + 150 },
    { name: 'Sat', calories: member.dailyStats.caloriesBurned },
    { name: 'Sun', calories: 150 }
  ];

  const handleAddWeightLog = (e) => {
    e.preventDefault();
    if (!newWeight || !newWeek) return;

    const wt = parseFloat(newWeight);
    if (isNaN(wt)) return;

    updateActiveMember(m => {
      const updatedHistory = [...m.weightHistory, { date: newWeek, weight: wt }];
      return {
        ...m,
        weight: wt, // update current weight dynamically
        weightHistory: updatedHistory
      };
    });

    setNewWeight('');
    setNewWeek('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 max-w-7xl mx-auto space-y-8"
    >
      <Helmet>
        <title>{member.name}'s Fitness Progress | FitCore</title>
        <meta name="description" content="View weight logs, track BMI, and analyze weekly calories burned." />
      </Helmet>

      {/* Overview Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Current Weight */}
        <div className="bg-dark-card border border-gray-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Current Weight</span>
            <div className="text-3xl font-display text-white mt-1">{currentWeight} kg</div>
            <p className="text-xs text-gray-400 mt-0.5">Initial: {initialWeight} kg</p>
          </div>
          <div className="bg-brand/10 text-brand p-3.5 rounded-xl">
            <Scale size={24} />
          </div>
        </div>

        {/* Card 2: Target Weight */}
        <div className="bg-dark-card border border-gray-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Target Weight</span>
            <div className="text-3xl font-display text-white mt-1">{targetWeight} kg</div>
            <p className="text-xs text-brand mt-0.5 font-semibold">Goal: {member.goal}</p>
          </div>
          <div className="bg-orange-500/10 text-orange-500 p-3.5 rounded-xl">
            <Target size={24} />
          </div>
        </div>

        {/* Card 3: Weight Lost */}
        <div className="bg-dark-card border border-gray-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Weight Lost</span>
            <div className="text-3xl font-display text-white mt-1">
              {weightLost > 0 ? `-${weightLost.toFixed(1)}` : weightLost < 0 ? `+${Math.abs(weightLost).toFixed(1)}` : '0'} kg
            </div>
            <p className="text-xs text-gray-400 mt-0.5">Progress to target</p>
          </div>
          <div className="bg-green-500/10 text-green-500 p-3.5 rounded-xl">
            <TrendingDown size={24} />
          </div>
        </div>

        {/* Card 4: BMI Tracker */}
        <div className="bg-dark-card border border-gray-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Body Mass Index (BMI)</span>
            <div className="text-3xl font-display text-white mt-1">{bmi}</div>
            <span className={`inline-block text-[10px] font-bold px-2 py-0.5 border rounded-full mt-1 ${bmiCat.color}`}>
              {bmiCat.text}
            </span>
          </div>
          <div className="bg-purple-500/10 text-purple-500 p-3.5 rounded-xl">
            <Activity size={24} />
          </div>
        </div>

      </section>

      {/* Main Charts & Inputs Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Weight Progression Graph & Form */}
        <section className="lg:col-span-2 bg-dark-card border border-gray-800 rounded-3xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <Scale className="text-brand" size={24} />
                <h2 className="text-xl font-display uppercase tracking-wide">Weight Progression</h2>
              </div>
              
              {/* Quick weight log form */}
              <form onSubmit={handleAddWeightLog} className="flex gap-2 w-full sm:w-auto">
                <input 
                  type="text" 
                  placeholder="e.g. Week 5" 
                  value={newWeek}
                  onChange={(e) => setNewWeek(e.target.value)}
                  className="bg-black border border-gray-800 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-none focus:border-brand w-24"
                />
                <input 
                  type="number" 
                  step="0.1"
                  placeholder="Weight (kg)"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="bg-black border border-gray-800 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-none focus:border-brand w-24"
                />
                <button 
                  type="submit"
                  className="bg-brand hover:bg-brand-hover text-white px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1 shrink-0"
                >
                  <Plus size={12} /> Log
                </button>
              </form>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={member.weightHistory}>
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF4D00" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#FF4D00" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
                  <XAxis dataKey="date" stroke="var(--text-muted)" tick={{ fontSize: 11 }} />
                  <YAxis stroke="var(--text-muted)" domain={['dataMin - 3', 'dataMax + 3']} tick={{ fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)', borderRadius: '12px' }}
                    labelStyle={{ color: 'var(--text-primary)', fontWeight: 'bold' }}
                    itemStyle={{ color: '#FF4D00' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#FF4D00" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#weightGrad)"
                    dot={{ r: 4, fill: '#FF4D00', strokeWidth: 0 }}
                    activeDot={{ r: 6 }} 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="text-xs text-gray-500 mt-6 pt-4 border-t border-gray-800 flex items-center gap-2">
            <Sparkles size={14} className="text-brand shrink-0" />
            <p>Log your weight weekly to keep the charts up to date. Target weight is indicated on the card above.</p>
          </div>
        </section>

        {/* Daily Calories Burned Graph */}
        <section className="bg-dark-card border border-gray-800 rounded-3xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Activity className="text-brand" size={24} />
              <h2 className="text-xl font-display uppercase tracking-wide">Calories Burned</h2>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={caloriesBurnedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-muted)" tick={{ fontSize: 11 }} />
                  <YAxis stroke="var(--text-muted)" tick={{ fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)', borderRadius: '12px' }}
                    labelStyle={{ color: 'var(--text-primary)', fontWeight: 'bold' }}
                    itemStyle={{ color: '#FF4D00' }}
                  />
                  <Bar 
                    dataKey="calories" 
                    fill="#FF4D00" 
                    radius={[8, 8, 0, 0]}
                    maxBarSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="text-xs text-gray-500 mt-6 pt-4 border-t border-gray-800 flex items-center gap-2">
            <Calendar size={14} className="text-brand shrink-0" />
            <p>Bar chart represents estimated calories burned over the past 7 days based on activity logs.</p>
          </div>
        </section>

      </div>
    </motion.div>
  );
}
