import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar
} from 'recharts';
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
  // Example admin stats (replace with real data as needed)
  const adminStats = [
    { label: 'App Users', value: 42, icon: User },
    { label: 'Payments', value: '$2,340', icon: Shield },
    { label: 'AI Usage', value: '1,200', icon: Bell },
    { label: 'Referrals', value: 18, icon: Palette },
  ];

  // Mock data for two users
  const paymentsData = [
    { month: 'Jan', userA: 1200, userB: 900 },
    { month: 'Feb', userA: 1500, userB: 1100 },
    { month: 'Mar', userA: 1700, userB: 1300 },
    { month: 'Apr', userA: 1400, userB: 1200 },
    { month: 'May', userA: 1800, userB: 1500 },
  ];
  const usersData = [
    { month: 'Jan', userA: 20, userB: 15 },
    { month: 'Feb', userA: 25, userB: 18 },
    { month: 'Mar', userA: 30, userB: 22 },
    { month: 'Apr', userA: 35, userB: 25 },
    { month: 'May', userA: 40, userB: 28 },
  ];
  const aiUsageData = [
    { month: 'Jan', userA: 100, userB: 80 },
    { month: 'Feb', userA: 120, userB: 90 },
    { month: 'Mar', userA: 140, userB: 110 },
    { month: 'Apr', userA: 160, userB: 120 },
    { month: 'May', userA: 180, userB: 130 },
  ];
  const referralData = [
    { month: 'Jan', userA: 2, userB: 1 },
    { month: 'Feb', userA: 4, userB: 2 },
    { month: 'Mar', userA: 6, userB: 3 },
    { month: 'Apr', userA: 8, userB: 4 },
    { month: 'May', userA: 10, userB: 5 },
  ];

  return (
    <AppLayout>
      <div className="w-full flex flex-col items-center gap-8 py-6 animate-fade-in">
        {isAdmin && (
          <section className="w-full max-w-5xl bg-card rounded-2xl border border-border shadow-lg p-8 flex flex-col gap-8">
            <h2 className="text-2xl font-extrabold text-primary mb-2 tracking-tight">Admin Dashboard</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-6">
              {adminStats.map(stat => (
                <div key={stat.label} className="rounded-xl p-6 flex flex-col items-center shadow border border-border bg-background transition hover:shadow-lg">
                  <stat.icon className="h-7 w-7 text-primary mb-2" />
                  <span className="text-2xl font-extrabold text-foreground mb-1">{stat.value}</span>
                  <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
            {/* Graphs Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Payments Graph */}
              <div className="bg-background rounded-xl p-6 shadow border border-border relative flex flex-col">
                <h3 className="font-semibold mb-3 text-primary">Payments Over Time</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={paymentsData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="userA" stroke="#6366f1" name="User A" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="userB" stroke="#f59e42" name="User B" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              {/* App Users Graph */}
              <div className="bg-background rounded-xl p-6 shadow border border-border relative flex flex-col">
                <h3 className="font-semibold mb-3 text-primary">App Users Growth</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={usersData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="userA" fill="#6366f1" name="User A" radius={[8,8,0,0]} />
                    <Bar dataKey="userB" fill="#f59e42" name="User B" radius={[8,8,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {/* AI Usage Graph */}
              <div className="bg-background rounded-xl p-6 shadow border border-border relative flex flex-col">
                <h3 className="font-semibold mb-3 text-primary">AI Usage (Gemini & OpenAI)</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={aiUsageData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="userA" stroke="#6366f1" name="User A" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="userB" stroke="#f59e42" name="User B" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              {/* Referral Math Graph */}
              <div className="bg-background rounded-xl p-6 shadow border border-border relative flex flex-col">
                <h3 className="font-semibold mb-3 text-primary">Referral Math (Linear)</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={referralData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="userA" stroke="#6366f1" name="User A" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="userB" stroke="#f59e42" name="User B" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            {/* Admin/Developer Info Card */}
            <div className="bg-card rounded-xl border border-border shadow p-6 flex flex-col md:flex-row items-center gap-6 mt-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-primary mb-1">Admin & Developer Info</h3>
                <p className="text-muted-foreground text-sm mb-2">This dashboard is managed by the admin team. For support or feature requests, contact:</p>
                <ul className="text-sm text-foreground list-disc pl-5">
                  <li><span className="font-semibold">Lead Admin:</span> admin@example.com</li>
                  <li><span className="font-semibold">Lead Developer:</span> dev@example.com</li>
                </ul>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-extrabold text-2xl shadow">AD</div>
                <span className="text-xs text-muted-foreground">Admin Team</span>
              </div>
            </div>
          </section>
        )}
        <div className="w-full max-w-2xl space-y-8">
        {/* Profile section */}
        <section className="bg-card rounded-xl border border-border p-6 shadow flex flex-col gap-4">
          <div className="flex items-center gap-3 mb-2">
            <User className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-extrabold text-foreground leading-tight tracking-tight">Profile</h2>
          </div>
          <div className="flex items-center gap-6">
            {isCandidate ? (
              <img 
                src={candidatePortrait} 
                alt={user?.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-primary/30 shadow"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow">
                <span className="text-primary-foreground font-extrabold text-2xl">
                  {user?.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            )}
            <div>
              <h3 className="text-xl font-extrabold text-foreground leading-tight tracking-tight">{user?.name}</h3>
              <p className="text-muted-foreground text-sm">{user?.email}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                {user && getRoleName(user.role)}
              </span>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-card rounded-xl border border-border p-6 shadow flex flex-col gap-4">
          <div className="flex items-center gap-3 mb-2">
            <Bell className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-extrabold text-foreground leading-tight tracking-tight">Notifications</h2>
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
        <section className="bg-card rounded-xl border border-border p-6 shadow flex flex-col gap-4">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-extrabold text-foreground leading-tight tracking-tight">Data & Privacy</h2>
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
        <section className="bg-card rounded-xl border border-border p-6 shadow flex flex-col gap-4">
          <div className="flex items-center gap-3 mb-2">
            <Palette className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-extrabold text-foreground leading-tight tracking-tight">Appearance</h2>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex-1 p-4 rounded-xl border-2 border-primary bg-background cursor-pointer transition hover:bg-primary/5">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-primary" />
                <span className="text-base font-semibold text-foreground leading-tight">Campaign Theme</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 leading-snug">Navy & Gold</p>
            </div>
          </div>
        </section>

        {/* Sign out */}
        <Button 
          variant="outline" 
          className="w-full justify-center gap-2 text-destructive hover:text-destructive hover:bg-destructive/10 font-bold py-3 text-base rounded-xl"
          onClick={logout}
        >
          <LogOut className="h-5 w-5" />
          Sign out
        </Button>
      </div>
        {/* Example: Hide notification settings if not canWrite */}
        {canWrite && (
          <section className="bg-card rounded-xl border border-border p-6 shadow flex flex-col gap-4 mt-8">
            {/* Notification settings and other controls go here */}
          </section>
        )}
      </div>
    </AppLayout>
  );
}
