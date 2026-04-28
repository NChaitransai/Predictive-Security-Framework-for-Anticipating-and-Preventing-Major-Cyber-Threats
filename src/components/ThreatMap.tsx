import React from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker
} from "react-simple-maps";
import { useWebSocket } from "@/contexts/WebSocketContext";

// Simple low-res topojson mapping to draw countries
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const ThreatMap = () => {
  const { liveThreats } = useWebSocket();

  // Filter to only critical/high threats for visual clarity if preferred, 
  // or just show all. We show all that have coordinates.
  const mappedThreats = liveThreats.filter(t => t.coordinates && t.is_threat);

  return (
    <div className="w-full h-[400px] glass-dark border border-primary/20 rounded-lg relative overflow-hidden">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-sm font-bold tracking-widest text-primary uppercase">
          GLOBAL THREAT RADAR
        </h3>
        <p className="text-xs text-muted-foreground mt-1 text-red-400 font-mono">
          Detecting Active Trajectories...
        </p>
      </div>
      
      <ComposableMap 
        projection="geoMercator" 
        projectionConfig={{ scale: 120 }}
        className="w-full h-full opacity-80"
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="#1f2937" // Dark slate country fill
                stroke="#374151" // Border color
                strokeWidth={0.5}
                style={{
                  default: { outline: "none" },
                  hover: { fill: "#3b82f6", outline: "none", opacity: 0.5 },
                  pressed: { outline: "none" },
                }}
              />
            ))
          }
        </Geographies>

        {mappedThreats.map((threat, index) => {
          if (!threat.coordinates) return null;
          
          return (
            <Marker key={index} coordinates={threat.coordinates}>
              <circle r={4} fill="#ff003c" className="animate-ping absolute" />
              <circle r={2} fill="#ff003c" />
            </Marker>
          );
        })}
      </ComposableMap>
    </div>
  );
};

export default ThreatMap;
