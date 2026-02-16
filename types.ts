
export interface CustomerData {
  id: string;
  name: string;
  avatar: string;
  message: string;
  sentiment: 'negative' | 'neutral' | 'positive';
  aiLabel: string;
  position: { x: number; y: number };
  speed: number;
}

export enum JourneyAct {
  Hero = 'hero',
  Chaos = 'chaos',
  Lens = 'lens',
  Dashboard = 'dashboard'
}
