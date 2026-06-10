export const sampleMembers = [
  {
    id: "m1",
    name: "Alex Johnson",
    age: 28,
    gender: "Male",
    height: "180 cm",
    weight: 82,
    goal: "Muscle Gain",
    joinDate: "2026-01-15",
    membershipPlan: "Pro Annual",
    profilePhoto: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    weightHistory: [
      { date: "2026-01-15", weight: 75 },
      { date: "2026-02-15", weight: 77 },
      { date: "2026-03-15", weight: 79 },
      { date: "2026-04-15", weight: 80.5 },
      { date: "2026-05-15", weight: 82 }
    ],
    journey: [
      { date: "2026-01-15", milestone: "Started Bulk Phase at 75kg", type: "start" },
      { date: "2026-02-20", milestone: "Increased daily caloric intake to 3200 kcal", type: "nutrition" },
      { date: "2026-03-15", milestone: "Hit 79kg! Muscle mass increasing visibly", type: "achievement" },
      { date: "2026-04-10", milestone: "Hit a plateau, adjusted protein intake", type: "adjustment" },
      { date: "2026-05-15", milestone: "Reached 82kg milestone. Strength up by 20%", type: "success" }
    ],
    workoutPlan: {
      monday: { focus: "Chest", exercises: [{ name: "Bench Press", sets: 4, reps: 10, weight: 80, done: true }, { name: "Incline Dumbbell Press", sets: 3, reps: 12, weight: 30, done: true }] },
      tuesday: { focus: "Back", exercises: [{ name: "Pull-ups", sets: 4, reps: 10, weight: 0, done: false }, { name: "Barbell Rows", sets: 3, reps: 10, weight: 60, done: false }] },
      wednesday: { focus: "Legs", exercises: [{ name: "Squats", sets: 4, reps: 8, weight: 100, done: false }, { name: "Leg Press", sets: 3, reps: 12, weight: 200, done: false }] },
      thursday: { focus: "Shoulders", exercises: [{ name: "Overhead Press", sets: 4, reps: 10, weight: 50, done: false }] },
      friday: { focus: "Arms", exercises: [{ name: "Bicep Curls", sets: 3, reps: 12, weight: 15, done: false }, { name: "Tricep Pushdowns", sets: 3, reps: 12, weight: 25, done: false }] },
      saturday: { focus: "Core", exercises: [{ name: "Plank", sets: 3, reps: 60, weight: 0, done: false }] },
      sunday: { focus: "Rest", exercises: [] }
    },
    progressPercent: 75,
    streak: 12,
    PRs: { benchPress: 90, squat: 110, deadlift: 140 },
    badges: ["30 Day Warrior", "First PR"],
    trainerNotes: "Alex is progressing well on the bulk, needs to focus a bit more on flexibility."
  },
  {
    id: "m2",
    name: "Sarah Miller",
    age: 34,
    gender: "Female",
    height: "165 cm",
    weight: 64,
    goal: "Weight Loss",
    joinDate: "2026-03-01",
    membershipPlan: "Monthly Flex",
    profilePhoto: "https://i.pravatar.cc/150?u=a04258a2462d826712d",
    weightHistory: [
      { date: "2026-03-01", weight: 70 },
      { date: "2026-04-01", weight: 67 },
      { date: "2026-05-01", weight: 65 },
      { date: "2026-05-25", weight: 64 }
    ],
    journey: [
      { date: "2026-03-01", milestone: "Started Weight Loss Journey at 70kg", type: "start" },
      { date: "2026-03-15", milestone: "Consistently hitting 10k steps/day", type: "achievement" },
      { date: "2026-04-01", milestone: "Dropped 3kg in first month!", type: "success" },
      { date: "2026-05-25", milestone: "Down to 64kg, feeling energetic", type: "success" }
    ],
    workoutPlan: {
      monday: { focus: "Full Body HIIT", exercises: [{ name: "Burpees", sets: 4, reps: 15, weight: 0, done: false }, { name: "Kettlebell Swings", sets: 4, reps: 20, weight: 16, done: false }] },
      tuesday: { focus: "Active Recovery", exercises: [{ name: "Yoga", sets: 1, reps: 45, weight: 0, done: false }] },
      wednesday: { focus: "Lower Body", exercises: [{ name: "Goblet Squats", sets: 4, reps: 15, weight: 20, done: false }, { name: "Lunges", sets: 3, reps: 20, weight: 10, done: false }] },
      thursday: { focus: "Cardio", exercises: [{ name: "Treadmill Run", sets: 1, reps: 30, weight: 0, done: false }] },
      friday: { focus: "Upper Body", exercises: [{ name: "Push-ups", sets: 3, reps: 15, weight: 0, done: false }, { name: "Dumbbell Rows", sets: 3, reps: 15, weight: 12, done: false }] },
      saturday: { focus: "Core & Mobility", exercises: [{ name: "Russian Twists", sets: 3, reps: 30, weight: 5, done: false }] },
      sunday: { focus: "Rest", exercises: [] }
    },
    progressPercent: 60,
    streak: 5,
    PRs: { squat: 50, deadlift: 60 },
    badges: ["Goal Crusher"],
    trainerNotes: "Great energy during HIIT sessions. Remind to hydrate."
  },
  {
    id: "m3",
    name: "David Chen",
    age: 42,
    gender: "Male",
    height: "175 cm",
    weight: 78,
    goal: "General Fitness",
    joinDate: "2025-11-10",
    membershipPlan: "VIP Annual",
    profilePhoto: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    weightHistory: [
      { date: "2025-11-10", weight: 85 },
      { date: "2026-01-10", weight: 82 },
      { date: "2026-03-10", weight: 80 },
      { date: "2026-05-10", weight: 78 }
    ],
    journey: [
      { date: "2025-11-10", milestone: "Started Fitness Program", type: "start" },
      { date: "2026-01-10", milestone: "Improved resting heart rate significantly", type: "achievement" },
      { date: "2026-05-10", milestone: "Maintained steady routine for 6 months", type: "success" }
    ],
    workoutPlan: {
      monday: { focus: "Chest & Triceps", exercises: [{ name: "Machine Press", sets: 3, reps: 12, weight: 60, done: true }] },
      tuesday: { focus: "Cardio", exercises: [{ name: "Cycling", sets: 1, reps: 40, weight: 0, done: true }] },
      wednesday: { focus: "Back & Biceps", exercises: [{ name: "Lat Pulldown", sets: 3, reps: 12, weight: 50, done: false }] },
      thursday: { focus: "Rest", exercises: [] },
      friday: { focus: "Legs", exercises: [{ name: "Leg Extensions", sets: 3, reps: 15, weight: 40, done: false }] },
      saturday: { focus: "Shoulders", exercises: [{ name: "Dumbbell Lateral Raises", sets: 3, reps: 15, weight: 10, done: false }] },
      sunday: { focus: "Yoga/Stretching", exercises: [{ name: "Mobility Flow", sets: 1, reps: 30, weight: 0, done: false }] }
    },
    progressPercent: 90,
    streak: 24,
    PRs: { benchPress: 75, squat: 90 },
    badges: ["Consistent", "30 Day Warrior"],
    trainerNotes: "Very consistent. Mobility has improved significantly."
  }
];
