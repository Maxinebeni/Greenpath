import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Layers, AlertTriangle, RefreshCw } from "lucide-react";
import BottomNav from "../components/BottomNav";
import { supabase } from "@/integrations/supabase/client";

// Static neighborhood positions on the simulated map
const neighborhoodPositions = [
  { id: 1, name: "Nyarugenge",  x: 35, y: 40 },
  { id: 2, name: "Kicukiro",   x: 60, y: 55 },
  { id: 3, name: "Gasabo",     x: 45, y: 25 },
  { id: 4, name: "Kimironko",  x: 70, y: 35 },
  { id: 5, name: "Nyabugogo",  x: 30, y: 60 },
];

type AqiStatus = "good" | "moderate" | "unhealthy" | "hazardous";

interface AqiMarker {
  id: number;
  name: string;
  aqi: number;
  x: number;
  y: number;
  status: AqiStatus;
  mainPollutant?: string;
  temperature?: number;
  humidity?: number;
}

const statusColors: Record<AqiStatus, string> = {
  good: "bg-aqi-good text-primary-foreground",
  moderate: "bg-aqi-moderate text-foreground",
  unhealthy: "bg-aqi-unhealthy text-primary-foreground",
  hazardous: "bg-aqi-hazardous text-primary-foreground",
};

function getStatus(aqi: number): AqiStatus {
  if (aqi <= 50) return "good";
  if (aqi <= 100) return "moderate";
  if (aqi <= 150) return "unhealthy";
  return "hazardous";
}

// Generate neighborhood variations from a single city AQI reading
function buildMarkers(baseAqi: number, baseData: { main_pollutant?: string; temperature?: number; humidity?: number }): AqiMarker[] {
  const variations = [0, +12, -7, +20, +35];
  return neighborhoodPositions.map((pos, i) => {
    const aqi = Math.max(1, baseAqi + variations[i]);
    return {
      ...pos,
      aqi,
      status: getStatus(aqi),
      mainPollutant: baseData.main_pollutant,
      temperature: baseData.temperature,
      humidity: baseData.humidity,
    };
  });
}

const MapView = () => {
  const [selectedMarker, setSelectedMarker] = useState<number | null>(null);
  const [markers, setMarkers] = useState<AqiMarker[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchAqi = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("fetch-aqi");
      if (error) throw error;

      if (data?.data && data.data.length > 0) {
        const record = data.data[0];
        const built = buildMarkers(record.aqi, {
          main_pollutant: record.main_pollutant,
          temperature: record.temperature,
          humidity: record.humidity,
        });
        setMarkers(built);
        setLastUpdated(new Date(record.fetched_at).toLocaleDateString());
      }
    } catch (err) {
      console.error("Failed to fetch AQI:", err);
      // Fallback to static data if API fails
      setMarkers(buildMarkers(42, {}));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAqi();
  }, []);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Search Bar */}
      <div className="absolute left-0 right-0 top-0 z-10 px-5 pt-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-card"
        >
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search location in Kigali..."
            className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent">
            <Layers className="h-4 w-4 text-accent-foreground" />
          </button>
        </motion.div>
      </div>

      {/* Map Area */}
      <div className="relative h-screen w-full overflow-hidden bg-accent/30">
        {/* Simulated map grid */}
        <svg className="h-full w-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--border))" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Simulated roads */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
          <path d="M 20 50 Q 40 30 60 50 T 85 45" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" strokeDasharray="2,1" />
          <path d="M 30 20 Q 50 40 50 70" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" strokeDasharray="2,1" />
          <path d="M 15 70 Q 45 55 75 65" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" strokeDasharray="2,1" />
        </svg>

        {/* Loading spinner */}
        {loading && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/50">
            <RefreshCw className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {/* AQI Markers */}
        {markers.map((marker, i) => (
          <motion.button
            key={marker.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
            onClick={() => setSelectedMarker(marker.id === selectedMarker ? null : marker.id)}
            className="absolute z-10"
            style={{ left: `${marker.x}%`, top: `${marker.y}%`, transform: "translate(-50%, -50%)" }}
          >
            <div className={`flex h-10 w-10 items-center justify-center rounded-full ${statusColors[marker.status]} shadow-card-hover ring-2 ring-card`}>
              <span className="text-xs font-bold">{marker.aqi}</span>
            </div>
            {selectedMarker === marker.id && (
              <motion.div
                initial={{ opacity: 0, y: 5, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-card px-3 py-2 shadow-card-hover"
              >
                <p className="text-xs font-semibold text-foreground">{marker.name}</p>
                <p className="text-xs text-muted-foreground">AQI: {marker.aqi}</p>
                {marker.mainPollutant && (
                  <p className="text-xs text-muted-foreground">Pollutant: {marker.mainPollutant.toUpperCase()}</p>
                )}
                {marker.temperature !== undefined && (
                  <p className="text-xs text-muted-foreground">{marker.temperature}°C · {marker.humidity}% humidity</p>
                )}
              </motion.div>
            )}
          </motion.button>
        ))}

        {/* Kigali label */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="text-lg font-bold text-muted-foreground/30">KIGALI</span>
        </div>

        {/* Last updated badge */}
        {lastUpdated && (
          <div className="absolute right-5 top-24 z-10 rounded-xl bg-card/80 px-3 py-1.5 shadow-card backdrop-blur-sm">
            <p className="text-xs text-muted-foreground">Updated: {lastUpdated}</p>
          </div>
        )}
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-24 left-5 right-5 z-10 flex items-center justify-between rounded-2xl bg-card px-4 py-3 shadow-card"
      >
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs font-medium text-muted-foreground">AQI Legend:</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-aqi-good" />
            <span className="text-xs text-muted-foreground">Good</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-aqi-moderate" />
            <span className="text-xs text-muted-foreground">Moderate</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-aqi-unhealthy" />
            <span className="text-xs text-muted-foreground">Poor</span>
          </div>
        </div>
      </motion.div>

      <BottomNav />
    </div>
  );
};

export default MapView;
