import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Leaf, Wind, ChevronRight, Navigation } from "lucide-react";
import BottomNav from "../components/BottomNav";

const routes = [
  {
    id: 1,
    name: "Green Route",
    from: "KG 7 Ave, Kigali",
    to: "Kimironko Market",
    duration: "24 min",
    distance: "8.2 km",
    co2Saved: "2.8 kg",
    greenScore: 92,
    isGreen: true,
  },
  {
    id: 2,
    name: "Standard Route",
    from: "KG 7 Ave, Kigali",
    to: "Kimironko Market",
    duration: "18 min",
    distance: "6.5 km",
    co2Saved: "0.3 kg",
    greenScore: 45,
    isGreen: false,
  },
];

const RouteView = () => {
  const [origin, setOrigin] = useState("KG 7 Ave, Kigali");
  const [destination, setDestination] = useState("Kimironko Market");
  const [selectedRoute, setSelectedRoute] = useState(1);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="green-gradient-soft px-5 pb-6 pt-12">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl font-bold text-foreground"
        >
          Find Green Route
        </motion.h1>
      </div>

      {/* Origin / Destination */}
      <div className="px-5 py-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-card p-4 shadow-card"
        >
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center gap-1">
              <div className="h-3 w-3 rounded-full bg-primary" />
              <div className="h-8 w-0.5 bg-border" />
              <div className="h-3 w-3 rounded-full border-2 border-primary bg-card" />
            </div>
            <div className="flex flex-1 flex-col gap-3">
              <input
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="rounded-xl bg-secondary px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                placeholder="Origin"
              />
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="rounded-xl bg-secondary px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                placeholder="Destination"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Route Options */}
      <div className="px-5">
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Available Routes
        </h3>
        <div className="space-y-3">
          {routes.map((route, i) => (
            <motion.button
              key={route.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              onClick={() => setSelectedRoute(route.id)}
              className={`w-full rounded-2xl p-4 text-left shadow-card transition-all ${
                selectedRoute === route.id
                  ? "bg-accent ring-2 ring-primary"
                  : "bg-card"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {route.isGreen ? (
                    <Leaf className="h-5 w-5 text-primary" />
                  ) : (
                    <Navigation className="h-5 w-5 text-muted-foreground" />
                  )}
                  <span className="font-semibold text-foreground">{route.name}</span>
                  {route.isGreen && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                      Eco
                    </span>
                  )}
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>

              <div className="mt-3 flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {route.duration}
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {route.distance}
                </div>
                <div className="flex items-center gap-1 text-primary">
                  <Wind className="h-3.5 w-3.5" />
                  {route.co2Saved} saved
                </div>
              </div>

              {/* Green Score Bar */}
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Green Score</span>
                  <span className="font-semibold text-foreground">{route.greenScore}/100</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${route.greenScore}%` }}
                    transition={{ delay: 0.5 + i * 0.15, duration: 0.8 }}
                    className={`h-full rounded-full ${route.isGreen ? "green-gradient" : "bg-muted-foreground/40"}`}
                  />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Start Navigation Button */}
      <div className="mt-6 px-5">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileTap={{ scale: 0.97 }}
          className="w-full rounded-2xl py-4 text-center font-semibold green-gradient text-primary-foreground shadow-card"
        >
          Start Green Navigation
        </motion.button>
      </div>

      <BottomNav />
    </div>
  );
};

export default RouteView;
