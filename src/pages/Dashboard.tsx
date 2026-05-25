import { motion } from "framer-motion";
import { Wind, TreePine, Route } from "lucide-react";
import AqiGauge from "../components/AqiGauge";
import StatCard from "../components/StatCard";
import BottomNav from "../components/BottomNav";
import { useAuth } from "@/contexts/AuthContext";

const Dashboard = () => {
  const { profile } = useAuth();
  const firstName = profile?.full_name?.split(" ")[0] || "there";
  const initials = profile?.full_name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "GP";

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="green-gradient-soft px-5 pb-6 pt-12">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-muted-foreground">Good morning, {firstName} 👋</p>
            <h1 className="text-2xl font-bold text-foreground">GreenPath</h1>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <span className="text-sm font-bold text-primary-foreground">{initials}</span>
          </div>
        </motion.div>
      </div>

      {/* AQI Section */}
      <div className="px-5 py-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl bg-card p-6 shadow-card"
        >
          <h2 className="mb-4 text-center text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            Air Quality Index — Kigali
          </h2>
          <AqiGauge value={42} label="Current AQI in your area" />
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="px-5">
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Your Impact
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <StatCard icon={Wind} value="2.8kg" label="CO₂ Saved" delay={0.3} />
          <StatCard icon={Route} value="14.2km" label="Distance" delay={0.4} />
          <StatCard icon={TreePine} value="3" label="Trees Equiv." delay={0.5} />
        </div>
      </div>

      {/* Tips */}
      <div className="mt-6 px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl bg-accent p-4"
        >
          <h4 className="text-sm font-semibold text-accent-foreground">🌿 Green Tip</h4>
          <p className="mt-1 text-sm text-muted-foreground">
            Taking the Nyabugogo route today saves 0.4kg CO₂ compared to the highway. Every choice matters!
          </p>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Dashboard;
