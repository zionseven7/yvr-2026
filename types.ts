export interface Activity {
  time: string;
  title: string;
  description?: string;
  location?: string;
  type: 'transport' | 'food' | 'activity' | 'hotel' | 'strategy' | 'photo' | 'shopping';
  note?: string;
}

export interface CeoStrategy {
  title: string;
  points: string[];
}

export interface RainPlan {
  title: string;
  options: {
    name: string;
    description: string;
  }[];
}

export interface DayPlan {
  id: number;
  date: string;
  weekday: string;
  title: string;
  subtitle: string;
  weatherIcon?: string;
  timeline: Activity[];
  strategy?: CeoStrategy;
  rainPlan?: RainPlan;
}
