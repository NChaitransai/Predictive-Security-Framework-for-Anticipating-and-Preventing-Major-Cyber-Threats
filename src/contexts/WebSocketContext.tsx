import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { toast } from 'sonner';

type SimulationEvent = {
  threat_type?: string;
  type?: string;
  source_ip: string;
  target_ip: string;
  timestamp: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  is_threat: boolean;
  status?: string;
  action_taken?: string;
  coordinates?: [number, number];
  confidence_score?: number;
};

interface WebSocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  liveThreats: SimulationEvent[];
  liveNormalTraffic: SimulationEvent[];
}

const WebSocketContext = createContext<WebSocketContextType>({
  socket: null,
  isConnected: false,
  liveThreats: [],
  liveNormalTraffic: [],
});

export const useWebSocket = () => useContext(WebSocketContext);

export const WebSocketProvider = ({ children }: { children: ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [liveThreats, setLiveThreats] = useState<SimulationEvent[]>([]);
  const [liveNormalTraffic, setLiveNormalTraffic] = useState<SimulationEvent[]>([]);

  useEffect(() => {
    // Assuming backend runs on 5000 in dev
    const BACKEND_URL = import.meta.env.VITE_API_ORIGIN || `http://${window.location.hostname}:5000`;
    
    console.log('Connecting to WebSocket at', BACKEND_URL);
    const newSocket = io(BACKEND_URL, {
      withCredentials: true,
    });

    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('✅ Connected to WebSocket Server');
      setIsConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('❌ Disconnected from WebSocket Server');
      setIsConnected(false);
    });

    newSocket.on('new_threat', (data: SimulationEvent) => {
      console.log('🚨 NEW THREAT DETECTED:', data);
      
      // Keep only the latest 20 threats in state for UI performance
      setLiveThreats(prev => [data, ...prev].slice(0, 20));
      
      if (data.severity === 'critical' || data.severity === 'high') {
        toast.error(`CRITICAL THREAT: ${data.threat_type} from ${data.source_ip}`);
        
        // Native browser notification if granted
        if (Notification.permission === 'granted') {
          new Notification('Critical Threat Detected!', {
            body: `${data.threat_type} from ${data.source_ip}`,
          });
        }
      } else {
        toast.warning(`Suspicious Activity: ${data.threat_type}`);
      }
    });

    newSocket.on('normal_traffic', (data: SimulationEvent) => {
      setLiveNormalTraffic(prev => [data, ...prev].slice(0, 50));
    });

    // Request notification permission on mount
    if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
      Notification.requestPermission();
    }

    return () => {
      newSocket.close();
    };
  }, []);

  return (
    <WebSocketContext.Provider value={{ socket, isConnected, liveThreats, liveNormalTraffic }}>
      {children}
    </WebSocketContext.Provider>
  );
};
