
import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, CloudLightning, Loader2, Thermometer, Wind } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';

// Locations definition for Lombok
const LOCATIONS = [
  { name: 'West Lombok', sub: 'Senggigi', lat: -8.50, lng: 116.05 },
  { name: 'Central Lombok', sub: 'Mandalika', lat: -8.89, lng: 116.28 },
  { name: 'North Lombok', sub: 'Gili Trawangan', lat: -8.35, lng: 116.04 },
  { name: 'East Lombok', sub: 'Pink Beach', lat: -8.86, lng: 116.45 },
];

interface WeatherState {
  temp: number;
  conditionCode: number;
  windSpeed: number;
}

export const WeatherWidget: React.FC = () => {
  const [weatherData, setWeatherData] = useState<Record<string, WeatherState>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const { t } = useApp();

  // Fetch Weather Data from Open-Meteo API
  const fetchWeather = async () => {
    try {
      const promises = LOCATIONS.map(async (loc) => {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lng}&current=temperature_2m,weather_code,wind_speed_10m&timezone=Asia%2FSingapore`
        );
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        return {
          name: loc.name,
          data: {
            temp: Math.round(data.current.temperature_2m),
            conditionCode: data.current.weather_code,
            windSpeed: data.current.wind_speed_10m
          }
        };
      });

      const results = await Promise.all(promises);
      const newWeatherData: Record<string, WeatherState> = {};
      results.forEach(r => {
        newWeatherData[r.name] = r.data;
      });
      
      setWeatherData(newWeatherData);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch weather data", error);
      // Fallback data if API fails to prevent empty widget
      if (Object.keys(weatherData).length === 0) {
           const fallback: Record<string, WeatherState> = {};
           LOCATIONS.forEach(l => {
               fallback[l.name] = { temp: 29, conditionCode: 1, windSpeed: 12 };
           });
           setWeatherData(fallback);
      }
      setLoading(false);
    }
  };

  // Initial fetch and Hourly interval (3600000 ms)
  useEffect(() => {
    fetchWeather();
    const fetchInterval = setInterval(fetchWeather, 3600000);
    return () => clearInterval(fetchInterval);
  }, []);

  // Carousel Rotation (5 seconds)
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % LOCATIONS.length);
    }, 5000);
    return () => clearInterval(slideInterval);
  }, []);

  const currentLoc = LOCATIONS[currentIndex];
  const currentData = weatherData[currentLoc.name];

  const getWeatherIcon = (code: number) => {
    // WMO Weather interpretation
    // 0: Clear, 1-3: Partly Cloudy, 45-48: Fog, 51-67: Rain, 71+: Snow/Ice, 95+: Thunderstorm
    if (code <= 1) return <Sun className="text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" size={28} />;
    if (code <= 3) return <Cloud className="text-gray-300 drop-shadow-md" size={28} />;
    if (code <= 48) return <Cloud className="text-gray-400" size={28} />;
    if (code <= 67) return <CloudRain className="text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" size={28} />;
    if (code >= 95) return <CloudLightning className="text-purple-400 drop-shadow-[0_0_10px_rgba(192,132,252,0.5)]" size={28} />;
    return <CloudRain className="text-blue-400" size={28} />; // Default for showers (80-82)
  };

  const getWeatherLabel = (code: number) => {
    if (code <= 1) return 'Sunny';
    if (code <= 3) return 'Cloudy';
    if (code <= 48) return 'Foggy';
    if (code <= 67) return 'Rainy';
    if (code >= 95) return 'Storm';
    return 'Rainy';
  };

  return (
    <div className="fixed top-24 right-4 z-30 hidden lg:block">
      <div className="bg-white/10 dark:bg-[#0f172a]/60 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-[0_0_20px_rgba(0,242,255,0.1)] w-60 transition-all hover:border-neonCyan/40 group overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
            <span className="text-[10px] text-neonCyan uppercase font-bold tracking-widest flex items-center gap-1">
               <Thermometer size={12} /> Live Weather
            </span>
            {loading && <Loader2 size={12} className="text-white/50 animate-spin" />}
        </div>
        
        {/* Content */}
        <div className="relative h-20">
            {loading && Object.keys(weatherData).length === 0 ? (
                <div className="absolute inset-0 flex items-center justify-center text-white/50 text-xs">
                    <Loader2 size={16} className="animate-spin mr-2" />
                    Fetching...
                </div>
            ) : (
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={currentIndex}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center justify-between px-1 absolute inset-0 w-full"
                    >
                        <div>
                            <p className="text-white font-bold text-sm leading-tight truncate max-w-[110px]">{currentLoc.name}</p>
                            <p className="text-[10px] text-gray-400 mb-1">{currentLoc.sub}</p>
                            <div className="flex items-baseline gap-2">
                                <p className="text-3xl text-white font-light tracking-tighter">
                                    {currentData ? `${currentData.temp}°` : '--'}
                                </p>
                                {currentData && (
                                    <span className="text-[10px] text-gray-500 flex items-center gap-0.5">
                                        <Wind size={8} /> {currentData.windSpeed}km/h
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            {currentData ? getWeatherIcon(currentData.conditionCode) : <Cloud className="text-gray-500" size={28} />}
                            <span className="text-[10px] text-white/80 font-medium">
                                {currentData ? getWeatherLabel(currentData.conditionCode) : '-'}
                            </span>
                        </div>
                    </motion.div>
                </AnimatePresence>
            )}
        </div>

        {/* Progress Bars */}
        <div className="flex gap-1 mt-1 justify-center">
            {LOCATIONS.map((_, i) => (
                <div 
                    key={i} 
                    className={`h-1 rounded-full transition-all duration-500 ${
                        i === currentIndex 
                        ? 'w-6 bg-neonCyan shadow-[0_0_5px_rgba(0,242,255,0.5)]' 
                        : 'w-1.5 bg-white/10'
                    }`} 
                />
            ))}
        </div>
      </div>
    </div>
  );
};
