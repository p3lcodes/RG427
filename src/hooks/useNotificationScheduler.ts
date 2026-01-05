import { useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from './useNotifications';
import { Event, Task } from '@/types';

interface SchedulerOptions {
  events: Event[];
  tasks: Task[];
  enabled: boolean;
  reminderMinutes?: number; // Minutes before event to remind
}

export function useNotificationScheduler({ 
  events, 
  tasks, 
  enabled,
  reminderMinutes = 30 
}: SchedulerOptions) {
  const { sendNotification, requestPermission } = useNotifications();
  const navigate = useNavigate();
  const notifiedRef = useRef<Set<string>>(new Set());
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const checkEventReminders = useCallback(() => {
    if (!enabled) return;

    const now = new Date();
    
    events.forEach(event => {
      const eventDateTime = new Date(`${event.date}T${event.time}`);
      const reminderTime = new Date(eventDateTime.getTime() - reminderMinutes * 60 * 1000);
      const notificationKey = `event-${event.id}-${event.date}`;

      // Check if within reminder window (reminder time to event time)
      if (now >= reminderTime && now < eventDateTime && !notifiedRef.current.has(notificationKey)) {
        notifiedRef.current.add(notificationKey);
        
        const minutesUntil = Math.round((eventDateTime.getTime() - now.getTime()) / 60000);
        
        sendNotification({
          title: `📅 Upcoming: ${event.title}`,
          body: `Starting in ${minutesUntil} minutes at ${event.location}`,
          tag: notificationKey,
          onClick: () => navigate('/calendar'),
        });
      }
    });
  }, [events, enabled, reminderMinutes, sendNotification, navigate]);

  const checkTaskDeadlines = useCallback(() => {
    if (!enabled) return;

    const now = new Date();
    const today = now.toISOString().split('T')[0];

    tasks.forEach(task => {
      if (task.status === 'done') return;

      const notificationKey = `task-${task.id}-${task.deadline}`;
      
      // Check if deadline is today and not yet notified
      if (task.deadline === today && !notifiedRef.current.has(notificationKey)) {
        notifiedRef.current.add(notificationKey);
        
        sendNotification({
          title: `⚠️ Task Due Today: ${task.title}`,
          body: task.description,
          tag: notificationKey,
          onClick: () => navigate('/tasks'),
        });
      }

      // Check if deadline has passed (overdue)
      const overdueKey = `task-overdue-${task.id}`;
      if (task.deadline < today && !notifiedRef.current.has(overdueKey)) {
        notifiedRef.current.add(overdueKey);
        
        sendNotification({
          title: `🚨 Overdue Task: ${task.title}`,
          body: `Was due on ${new Date(task.deadline).toLocaleDateString()}`,
          tag: overdueKey,
          onClick: () => navigate('/tasks'),
        });
      }
    });
  }, [tasks, enabled, sendNotification, navigate]);

  // Initialize and run periodic checks
  useEffect(() => {
    if (!enabled) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Request permission on enable
    requestPermission();

    // Initial check
    checkEventReminders();
    checkTaskDeadlines();

    // Check every minute
    intervalRef.current = setInterval(() => {
      checkEventReminders();
      checkTaskDeadlines();
    }, 60000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [enabled, checkEventReminders, checkTaskDeadlines, requestPermission]);

  // Clear old notifications from cache daily
  useEffect(() => {
    const clearOldNotifications = () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      notifiedRef.current.forEach(key => {
        if (key.includes(yesterdayStr)) {
          notifiedRef.current.delete(key);
        }
      });
    };

    const dailyCleanup = setInterval(clearOldNotifications, 24 * 60 * 60 * 1000);
    return () => clearInterval(dailyCleanup);
  }, []);

  return { notifiedCount: notifiedRef.current.size };
}
