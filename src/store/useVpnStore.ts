import { create } from 'zustand';

interface VpnServer {
  id: string;
  country: string;
  city: string;
  code: string;
  load: number;
  ping: number;
  ip: string;
}

interface TelemetryData {
  downSpeed: string;
  upSpeed: string;
  ping: string;
  jitter: string;
}

interface VpnState {
  isConnected: boolean;
  isConnecting: boolean;
  selectedServer: VpnServer | null;
  telemetry: TelemetryData | null;
  activeTab: 'connect' | 'nodes' | 'config' | 'profile';
  profileSubView: 'main' | 'rewards' | 'billing';
  usage: { daily: number; monthly: number; limit: number } | null;
  points: number;
  isMoreMenuOpen: boolean;
  moreMenuSubView: 'main' | 'help' | 'privacy' | 'logs' | 'audit';
  isAuthenticated: boolean;
  user: { name: string; tier: string; email: string } | null;
  setConnected: (connected: boolean) => void;
  setConnecting: (connecting: boolean) => void;
  setSelectedServer: (server: VpnServer) => void;
  setTelemetry: (data: TelemetryData | null) => void;
  setActiveTab: (tab: 'connect' | 'nodes' | 'config' | 'profile') => void;
  setProfileSubView: (view: 'main' | 'rewards' | 'billing') => void;
  setUsage: (usage: { daily: number; monthly: number; limit: number }) => void;
  setPoints: (points: number) => void;
  setIsMoreMenuOpen: (isOpen: boolean) => void;
  setMoreMenuSubView: (view: 'main' | 'help' | 'privacy' | 'logs' | 'audit') => void;
  setAuthenticated: (auth: boolean) => void;
  setUser: (user: { name: string; tier: string; email: string } | null) => void;
}

export const useVpnStore = create<VpnState>((set) => ({
  isConnected: false,
  isConnecting: false,
  selectedServer: null,
  telemetry: null,
  activeTab: 'connect',
  profileSubView: 'main',
  usage: null,
  points: 842,
  isMoreMenuOpen: false,
  moreMenuSubView: 'main',
  isAuthenticated: false,
  user: null,
  setConnected: (connected) => set({ isConnected: connected, isConnecting: false }),
  setConnecting: (connecting) => set({ isConnecting: connecting }),
  setSelectedServer: (server) => set({ selectedServer: server }),
  setTelemetry: (data) => set({ telemetry: data }),
  setActiveTab: (tab) => set({ activeTab: tab, profileSubView: 'main' }),
  setProfileSubView: (view) => set({ profileSubView: view }),
  setUsage: (usage) => set({ usage }),
  setPoints: (points) => set({ points }),
  setIsMoreMenuOpen: (isOpen) => set({ isMoreMenuOpen: isOpen, moreMenuSubView: 'main' }),
  setMoreMenuSubView: (view) => set({ moreMenuSubView: view }),
  setAuthenticated: (auth) => set({ isAuthenticated: auth }),
  setUser: (user) => set({ user }),
}));
