import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  delay?: number;
}

const StatCard = ({ icon: Icon, value, label, delay = 0 }: StatCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="flex flex-col items-center gap-2 rounded-2xl bg-card p-4 shadow-card"
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
      <Icon className="h-5 w-5 text-accent-foreground" />
    </div>
    <span className="text-xl font-bold text-foreground">{value}</span>
    <span className="text-xs text-muted-foreground">{label}</span>
  </motion.div>
);

export default StatCard;
