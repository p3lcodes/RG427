import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { User, Bell, Shield, Palette, LogOut } from 'lucide-react';
import candidatePortrait from '@/assets/candidate-portrait.png';

export default function SettingsPage() {
  const { user, logout } = useAuth();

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

  const isCandidate = user?.role === 'candidate';

  return (
    <AppLayout>
      <div className="max-w-2xl space-y-6 animate-fade-in">
        {/* Profile section */}
        <section className="bg-card rounded-lg border border-border p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <User className="h-5 w-5 text-primary" />
            <h2 className="font-semibold text-foreground">Profile</h2>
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
              <h3 className="text-lg font-medium text-foreground">{user?.name}</h3>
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
            <h2 className="font-semibold text-foreground">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Event reminders</Label>
                <p className="text-sm text-muted-foreground">Get notified before scheduled events</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Task deadlines</Label>
                <p className="text-sm text-muted-foreground">Receive alerts for upcoming task deadlines</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Ward alerts</Label>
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
            <h2 className="font-semibold text-foreground">Data & Privacy</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Offline mode</Label>
                <p className="text-sm text-muted-foreground">Store data locally for offline access</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Auto-sync</Label>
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
            <h2 className="font-semibold text-foreground">Appearance</h2>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex-1 p-4 rounded-lg border-2 border-primary bg-background cursor-pointer">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-primary" />
                <span className="text-sm font-medium text-foreground">Campaign Theme</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Navy & Gold</p>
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
    </AppLayout>
  );
}
