export type UserRole = 'candidate' | 'secretary' | 'field_officer' | 'volunteer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Event {
  id: string;
  title: string;
  type: 'rally' | 'meeting' | 'travel' | 'other';
  date: string;
  time: string;
  location: string;
  ward?: string;
  notes?: string;
  attachments?: string[];
  createdBy: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  ward?: string;
  assignedTo: string;
  assignedBy: string;
  status: 'pending' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
}

export interface Ward {
  id: string;
  name: string;
  county: string;
  eventsHeld: number;
  estimatedAttendance: number;
  engagement: 'high' | 'medium' | 'low';
  lastVisit?: string;
  notes?: string;
}

export interface Note {
  id: string;
  content: string;
  type: 'text' | 'voice';
  ward?: string;
  event?: string;
  date: string;
  createdBy: string;
}

export interface TravelSchedule {
  id: string;
  destination: string;
  departureTime: string;
  estimatedArrival: string;
  distance?: string;
  driver?: string;
  vehicle?: string;
  overnight?: boolean;
  eventId?: string;
}
