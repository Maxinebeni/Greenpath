import { motion } from "framer-motion";
import { Wind, Route, TreePine, Award, Settings, ChevronRight, Leaf, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { useAuth } from "@/contexts/AuthContext";

const achievements = [
  { id: 1, name: "First Green Route", icon: "🌱", unlocked: true },
  { id: 2, name: "5kg CO₂ Saved", icon: "💨", unlocked: true },
  { id: 3, name: "10 Green Trips", icon: "🛣️", unlocked: false },
  { id: 4, name: "Eco Champion", icon: "🏆", unlocked: false },
];

const Profile = () => {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const greenScore = 87;

  const displayName = profile?.full_name || "Kigali Rider";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const vehicleLabel = profile?.vehicle_type
    ? profile.vehicle_type.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "Commuter";

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth", { replace: true });
  };
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - greenScore / 100);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="green-gradient-soft px-5 pb-8 pt-12 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground shadow-card"
        >
          {initials}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl font-bold text-foreground"
        >
          {displayName}
        </motion.h1>
        <p className="text-sm text-muted-foreground">{vehicleLabel} · Eco commuter</p>
      </div>

      {/* Green Score */}
      <div className="px-5 -mt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-5 rounded-2xl bg-card p-5 shadow-card"
        >
          <div className="relative h-[120px] w-[120px] flex-shrink-0">
            <svg width="120" height="120" className="-rotate-90">
              <circle cx="60" cy="60" r={radius} fill="none" stroke="hsl(var(--muted))" strokeWidth="10" />
              <motion.circle
                cx="60" cy="60" r={radius} fill="none"
                stroke="hsl(var(--primary))" strokeWidth="10" strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Leaf className="h-4 w-4 text-primary mb-0.5" />
              <span className="text-2xl font-bold text-foreground">{greenScore}</span>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">Green Score</h3>
            <p className="text-sm text-muted-foreground">
              You're in the top 15% of eco-conscious commuters in Kigali!
            </p>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="mt-6 px-5">
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Your Stats
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Wind, value: "12.4 kg", label: "CO₂ Avoided" },
            { icon: Route, value: "48.7 km", label: "Distance Traveled" },
            { icon: TreePine, value: "6", label: "Trees Equivalent" },
            { icon: Award, value: "2", label: "Achievements" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="rounded-2xl bg-card p-4 shadow-card"
            >
              <stat.icon className="h-5 w-5 text-primary mb-2" />
              <p className="text-lg font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="mt-6 px-5">
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Achievements
        </h3>
        <div className="space-y-2">
          {achievements.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className={`flex items-center gap-3 rounded-2xl bg-card p-3 shadow-card ${
                !achievement.unlocked ? "opacity-50" : ""
              }`}
            >
              <span className="text-2xl">{achievement.icon}</span>
              <span className="flex-1 text-sm font-medium text-foreground">{achievement.name}</span>
              {achievement.unlocked && (
                <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                  Unlocked
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Settings & Logout */}
      <div className="mt-6 px-5 space-y-2">
        <button className="flex w-full items-center justify-between rounded-2xl bg-card p-4 shadow-card">
          <div className="flex items-center gap-3">
            <Settings className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Settings</span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>
        <button
          onClick={handleSignOut}
          className="flex w-full items-center justify-between rounded-2xl bg-card p-4 shadow-card"
        >
          <div className="flex items-center gap-3">
            <LogOut className="h-5 w-5 text-destructive" />
            <span className="text-sm font-medium text-destructive">Sign Out</span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;
