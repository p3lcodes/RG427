import { useEffect, useCallback, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

interface NotificationOptions {
  title: string;
  body: string;
  icon?: string;
  tag?: string;
  onClick?: () => void;
}

export function useNotifications() {
  const { toast } = useToast();
  const permissionRef = useRef<NotificationPermission>('default');

  useEffect(() => {
    if ('Notification' in window) {
      permissionRef.current = Notification.permission;
    }
  }, []);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (!('Notification' in window)) {
      toast({
        title: 'Notifications not supported',
        description: 'Your browser does not support push notifications.',
        variant: 'destructive',
      });
      return false;
    }

    if (Notification.permission === 'granted') {
      permissionRef.current = 'granted';
      return true;
    }

    if (Notification.permission === 'denied') {
      toast({
        title: 'Notifications blocked',
        description: 'Please enable notifications in your browser settings.',
        variant: 'destructive',
      });
      return false;
    }

    const permission = await Notification.requestPermission();
    permissionRef.current = permission;
    
    if (permission === 'granted') {
      toast({
        title: 'Notifications enabled',
        description: 'You will now receive event and task reminders.',
      });
      return true;
    }
    
    return false;
  }, [toast]);

  const sendNotification = useCallback(({ title, body, icon, tag, onClick }: NotificationOptions) => {
    if (!('Notification' in window) || Notification.permission !== 'granted') {
      // Fallback to toast if notifications not available
      toast({ title, description: body });
      return;
    }

    const notification = new Notification(title, {
      body,
      icon: icon || '/favicon.ico',
      tag,
      requireInteraction: true,
    });

    if (onClick) {
      notification.onclick = () => {
        window.focus();
        onClick();
        notification.close();
      };
    }

    // Auto-close after 10 seconds
    setTimeout(() => notification.close(), 10000);
  }, [toast]);

  const isSupported = 'Notification' in window;
  const isEnabled = permissionRef.current === 'granted';

  return {
    requestPermission,
    sendNotification,
    isSupported,
    isEnabled,
    permission: permissionRef.current,
  };
}
