import { motion } from "framer-motion";

interface AqiGaugeProps {
  value: number;
  label: string;
  size?: number;
}

const getAqiColor = (value: number) => {
  if (value <= 50) return "text-aqi-good";
  if (value <= 100) return "text-aqi-moderate";
  if (value <= 150) return "text-aqi-unhealthy";
  return "text-aqi-hazardous";
};

const getAqiLabel = (value: number) => {
  if (value <= 50) return "Good";
  if (value <= 100) return "Moderate";
  if (value <= 150) return "Unhealthy";
  return "Hazardous";
};

const getAqiStrokeColor = (value: number) => {
  if (value <= 50) return "hsl(142 71% 45%)";
  if (value <= 100) return "hsl(45 93% 47%)";
  if (value <= 150) return "hsl(15 90% 55%)";
  return "hsl(0 84% 50%)";
};

const AqiGauge = ({ value, label, size = 180 }: AqiGaugeProps) => {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value / 200, 1);
  const offset = circumference * (1 - progress);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={getAqiStrokeColor(value)}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className={`text-4xl font-bold ${getAqiColor(value)}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            {value}
          </motion.span>
          <span className="text-sm text-muted-foreground">{getAqiLabel(value)}</span>
        </div>
      </div>
      <p className="mt-2 text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
};

export default AqiGauge;
