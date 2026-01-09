import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuth } from '@/contexts/AuthContext';
import { useNotificationSettings } from '@/contexts/NotificationContext';
import { useNotifications } from '@/hooks/useNotifications';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, Bell, Shield, Palette, LogOut, AlertCircle } from 'lucide-react';
import candidatePortrait from '@/assets/candidate-portrait.png';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const isCandidate = user?.role === 'candidate';
  const isSecretary = user?.role === 'secretary';
  const isAdmin = user?.role === 'admin';
  const canWrite = isCandidate || isSecretary || isAdmin;
  const { notificationsEnabled, setNotificationsEnabled, reminderMinutes, setReminderMinutes } = useNotificationSettings();
  const { isSupported, requestPermission, permission } = useNotifications();

  const handleNotificationToggle = async (enabled: boolean) => {
    if (enabled) {
      const granted = await requestPermission();
      if (granted) {
        setNotificationsEnabled(true);
      }
    } else {
      setNotificationsEnabled(false);
    }
  };

  const getRoleName = (role: string) => {
    const names: Record<string, string> = {
      candidate: 'Candidate',
      secretary: 'Secretary / PA',
      field_officer: 'Field Officer',
      volunteer: 'Volunteer',
      admin: 'Administrator',
    };
    return names[role] || role;
  };

  // Removed duplicate declaration

  return (
    <AppLayout>
      <div className="max-w-2xl space-y-6 animate-fade-in px-2 sm:px-4 md:px-8 lg:px-16">
        {/* Profile section */}
        <section className="bg-card rounded-lg border border-border p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <User className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground leading-tight tracking-tight">Profile</h2>
          </div>
          
          <div className="flex items-center gap-4">
            {isCandidate ? (
              <img 
                src={candidatePortrait} 
                alt={user?.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">
                  {user?.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            )}
            <div>
              <h3 className="text-lg font-bold text-foreground leading-tight tracking-tight">{user?.name}</h3>
              <p className="text-muted-foreground">{user?.email}</p>
              <span className="inline-block mt-1 px-2 py-0.5 bg-accent text-accent-foreground text-xs font-medium rounded">
                {user && getRoleName(user.role)}
              </span>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-card rounded-lg border border-border p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground leading-tight tracking-tight">Notifications</h2>
          </div>
          
          {!isSupported && (
            <div className="flex items-center gap-2 p-3 mb-4 bg-destructive/10 text-destructive rounded-lg text-sm">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>Push notifications are not supported in this browser.</span>
            </div>
          )}

          {permission === 'denied' && (
            <div className="flex items-center gap-2 p-3 mb-4 bg-destructive/10 text-destructive rounded-lg text-sm">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>Notifications are blocked. Please enable them in your browser settings.</span>
            </div>
          )}
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-semibold leading-tight">Push notifications</Label>
                <p className="text-sm text-muted-foreground">Enable event reminders and task alerts</p>
              </div>
              <Switch 
                checked={notificationsEnabled} 
                onCheckedChange={handleNotificationToggle}
                disabled={!isSupported || permission === 'denied'}
              />
            </div>
            
            {notificationsEnabled && (
              <>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-semibold leading-tight">Reminder timing</Label>
                    <p className="text-sm text-muted-foreground">How early to remind before events</p>
                  </div>
                  <Select 
                    value={reminderMinutes.toString()} 
                    onValueChange={(val) => setReminderMinutes(parseInt(val))}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
            
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-semibold leading-tight">Ward alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified about ward coverage gaps</p>
              </div>
              <Switch />
            </div>
          </div>
        </section>

        {/* Data & Privacy */}
        <section className="bg-card rounded-lg border border-border p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground leading-tight tracking-tight">Data & Privacy</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-semibold leading-tight">Offline mode</Label>
                <p className="text-sm text-muted-foreground">Store data locally for offline access</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-semibold leading-tight">Auto-sync</Label>
                <p className="text-sm text-muted-foreground">Automatically sync when internet is available</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </section>

        {/* Appearance */}
        <section className="bg-card rounded-lg border border-border p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground leading-tight tracking-tight">Appearance</h2>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex-1 p-4 rounded-lg border-2 border-primary bg-background cursor-pointer">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-primary" />
                <span className="text-sm font-semibold text-foreground leading-tight">Campaign Theme</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 leading-snug">Navy & Gold</p>
            </div>
          </div>
        </section>

        {/* Sign out */}
        <Button 
          variant="outline" 
          className="w-full justify-center gap-2 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
      </div>
        {/* Example: Hide notification settings if not canWrite */}
        {canWrite && (
          <section className="bg-card rounded-lg border border-border p-5 shadow-card mt-6">
            {/* Notification settings and other controls go here */}
          </section>
        )}
    </AppLayout>
  );
}
