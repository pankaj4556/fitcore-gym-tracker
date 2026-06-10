import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './screens/Dashboard';
import Progress from './screens/Progress';
import Workout from './screens/Workout';
import Nutrition from './screens/Nutrition';
import Profile from './screens/Profile';

const initialMembers = [
  {
    id: "m0",
    name: "Pankaj",
    age: 20,
    gender: "Male",
    height: 175, // in cm
    weight: 72, // in kg
    targetWeight: 65, // in kg
    goal: "Fat Loss",
    joinDate: "2026-05-01",
    membershipPlan: "VIP Monthly",
    profilePhoto: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=200",
    dailyStats: {
      caloriesBurned: 650,
      steps: 8500,
      stepsTarget: 10000,
      water: 2.5,
      waterTarget: 3.0,
      workoutTime: 45,
      workoutTarget: 60,
      sleep: 7.5,
      sleepTarget: 8.0
    },
    goals: [
      { id: "g1", name: "Lose 10 kg", target: 10, current: 8, unit: "kg", percent: 80 },
      { id: "g2", name: "Run 5 km", target: 5, current: 3, unit: "km", percent: 60 },
      { id: "g3", name: "Drink 3L Water", target: 3, current: 2.7, unit: "L", percent: 90 }
    ],
    meals: {
      breakfast: 450,
      lunch: 700,
      dinner: 600,
      snacks: 250
    },
    weightHistory: [
      { date: "Week 1", weight: 75 },
      { date: "Week 2", weight: 74 },
      { date: "Week 3", weight: 73 },
      { date: "Week 4", weight: 72 }
    ],
    workoutPlan: {
      monday: { focus: "Chest", completed: true, exercises: [{ name: "Bench Press", sets: 4, reps: 10, weight: 60, done: true }, { name: "Incline Press", sets: 3, reps: 12, weight: 22, done: true }] },
      tuesday: { focus: "Back", completed: false, exercises: [{ name: "Pull-ups", sets: 4, reps: 10, weight: 0, done: false }, { name: "Lat Pulldown", sets: 3, reps: 12, weight: 45, done: false }] },
      wednesday: { focus: "Legs", completed: false, exercises: [{ name: "Squats", sets: 4, reps: 8, weight: 70, done: false }, { name: "Leg Press", sets: 3, reps: 12, weight: 150, done: false }] },
      thursday: { focus: "Cardio", completed: false, exercises: [{ name: "Treadmill Run", sets: 1, reps: 30, weight: 0, done: false }, { name: "Bicycle Sprint", sets: 3, reps: 5, weight: 0, done: false }] },
      friday: { focus: "Shoulders", completed: false, exercises: [{ name: "Overhead Press", sets: 4, reps: 10, weight: 35, done: false }, { name: "Lateral Raises", sets: 3, reps: 15, weight: 7, done: false }] },
      saturday: { focus: "Core", completed: false, exercises: [{ name: "Russian Twists", sets: 3, reps: 30, weight: 5, done: false }, { name: "Plank", sets: 3, reps: 60, weight: 0, done: false }] },
      sunday: { focus: "Rest", completed: false, exercises: [] }
    },
    recentActivity: [
      { id: "a1", date: "Today", detail: "Completed 9000 Steps", completed: true },
      { id: "a2", date: "Today", detail: "Finished 45 min Workout", completed: true },
      { id: "a3", date: "Yesterday", detail: "Completed 11000 Steps", completed: true },
      { id: "a4", date: "Yesterday", detail: "Finished 1 Hour Workout", completed: true }
    ]
  },
  {
    id: "m1",
    name: "Alex Johnson",
    age: 28,
    gender: "Male",
    height: 180,
    weight: 82,
    targetWeight: 80,
    goal: "Muscle Gain",
    joinDate: "2026-01-15",
    membershipPlan: "Pro Annual",
    profilePhoto: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=200",
    dailyStats: {
      caloriesBurned: 850,
      steps: 12000,
      stepsTarget: 10000,
      water: 3.2,
      waterTarget: 3.5,
      workoutTime: 75,
      workoutTarget: 60,
      sleep: 8.0,
      sleepTarget: 8.0
    },
    goals: [
      { id: "g1", name: "Bench Press 100kg", target: 100, current: 90, unit: "kg", percent: 90 },
      { id: "g2", name: "Consistent Workouts", target: 20, current: 18, unit: "days", percent: 90 }
    ],
    meals: {
      breakfast: 600,
      lunch: 900,
      dinner: 800,
      snacks: 400
    },
    weightHistory: [
      { date: "Week 1", weight: 79 },
      { date: "Week 2", weight: 80 },
      { date: "Week 3", weight: 81 },
      { date: "Week 4", weight: 82 }
    ],
    workoutPlan: {
      monday: { focus: "Chest & Triceps", completed: true, exercises: [{ name: "Bench Press", sets: 4, reps: 10, weight: 85, done: true }] },
      tuesday: { focus: "Back & Biceps", completed: true, exercises: [{ name: "Pull-ups", sets: 4, reps: 10, weight: 0, done: true }] },
      wednesday: { focus: "Legs", completed: false, exercises: [{ name: "Squats", sets: 4, reps: 8, weight: 100, done: false }] },
      thursday: { focus: "Shoulders", completed: false, exercises: [{ name: "Overhead Press", sets: 4, reps: 10, weight: 50, done: false }] },
      friday: { focus: "Arms", completed: false, exercises: [{ name: "Bicep Curls", sets: 3, reps: 12, weight: 15, done: false }] },
      saturday: { focus: "Core", completed: false, exercises: [{ name: "Planks", sets: 3, reps: 60, weight: 0, done: false }] },
      sunday: { focus: "Rest", completed: false, exercises: [] }
    },
    recentActivity: [
      { id: "a1", date: "Today", detail: "Bench pressed new PR 90kg", completed: true },
      { id: "a2", date: "Yesterday", detail: "Completed Back & Biceps split", completed: true }
    ]
  }
];

function App() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [members, setMembers] = useState(initialMembers);
  const [selectedMemberId, setSelectedMemberId] = useState('m0');
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Sync class on documentElement for light mode styling
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.remove('light-mode');
    } else {
      document.documentElement.classList.add('light-mode');
    }
  }, [isDarkMode]);

  const activeMember = members.find(m => m.id === selectedMemberId) || members[0];

  // Helper to update fields of active member
  const updateActiveMember = (updater) => {
    setMembers(prevMembers => prevMembers.map(m => {
      if (m.id === selectedMemberId) {
        return updater(m);
      }
      return m;
    }));
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return (
          <Dashboard 
            member={activeMember} 
            updateActiveMember={updateActiveMember} 
          />
        );
      case 'progress':
        return (
          <Progress 
            member={activeMember} 
            updateActiveMember={updateActiveMember} 
          />
        );
      case 'workout':
        return (
          <Workout 
            member={activeMember} 
            updateActiveMember={updateActiveMember} 
          />
        );
      case 'nutrition':
        return (
          <Nutrition 
            member={activeMember} 
            updateActiveMember={updateActiveMember} 
          />
        );
      case 'profile':
        return (
          <Profile 
            member={activeMember} 
            updateActiveMember={updateActiveMember} 
          />
        );
      default:
        return <Dashboard member={activeMember} updateActiveMember={updateActiveMember} />;
    }
  };

  return (
    <div className={`min-h-screen bg-dark text-white font-sans transition-colors duration-300`}>
      <Navigation 
        currentScreen={currentScreen} 
        setCurrentScreen={setCurrentScreen} 
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        members={members}
        selectedMemberId={selectedMemberId}
        setSelectedMemberId={setSelectedMemberId}
      />
      
      {/* Main Content Area */}
      <main className="md:ml-64 pb-24 md:pb-8 min-h-screen overflow-x-hidden transition-all duration-300">
        {renderScreen()}
      </main>
    </div>
  );
}

export default App;

