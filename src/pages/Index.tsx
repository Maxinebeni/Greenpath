import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import SplashScreen from "../components/SplashScreen";

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const navigate = useNavigate();
  const { session, loading } = useAuth();

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
    if (session) {
      navigate("/dashboard", { replace: true });
    } else {
      navigate("/auth", { replace: true });
    }
  }, [navigate, session]);

  if (loading || showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return null;
};

export default Index;
