import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNotificationScheduler } from '@/hooks/useNotificationScheduler';
import { mockEvents, mockTasks } from '@/data/mockData';

interface NotificationContextType {
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
  reminderMinutes: number;
  setReminderMinutes: (minutes: number) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    const saved = localStorage.getItem('notifications_enabled');
    return saved ? JSON.parse(saved) : false;
  });

  const [reminderMinutes, setReminderMinutes] = useState(() => {
    const saved = localStorage.getItem('reminder_minutes');
    return saved ? JSON.parse(saved) : 30;
  });

  // Persist settings
  useEffect(() => {
    localStorage.setItem('notifications_enabled', JSON.stringify(notificationsEnabled));
  }, [notificationsEnabled]);

  useEffect(() => {
    localStorage.setItem('reminder_minutes', JSON.stringify(reminderMinutes));
  }, [reminderMinutes]);

  // Run the notification scheduler
  useNotificationScheduler({
    events: mockEvents,
    tasks: mockTasks,
    enabled: notificationsEnabled,
    reminderMinutes,
  });

  return (
    <NotificationContext.Provider value={{
      notificationsEnabled,
      setNotificationsEnabled,
      reminderMinutes,
      setReminderMinutes,
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotificationSettings() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotificationSettings must be used within NotificationProvider');
  }
  return context;
}
