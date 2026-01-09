import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { EventCard } from '@/components/dashboard/EventCard';
import { TaskCard } from '@/components/dashboard/TaskCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { WardHeatmap } from '@/components/wards/WardHeatmap';
import { WardEngagementChart } from '@/components/dashboard/WardEngagementChart';
import { mockEvents, mockTasks, mockWards, statsData } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { MapPin, Calendar, Users, CheckSquare, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import startupBg from '../../album/1.png';
// Removed album carousel from dashboard

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Filter today's events
  const today = new Date().toISOString().split('T')[0];
  const todaysEvents = mockEvents.filter(e => e.date === today);
  
  // Get pending tasks
  const pendingTasks = mockTasks.filter(t => t.status !== 'done').slice(0, 3);

  const isCandidate = user?.role === 'candidate';
  const isSecretary = user?.role === 'secretary';
  const isFieldOfficer = user?.role === 'field_officer';
  const isAdmin = user?.role === 'admin';
  const canWrite = isCandidate || isSecretary || isAdmin;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <AppLayout>
      <div className="space-y-6 px-2 sm:px-4 md:px-8 lg:px-16">
        {/* Dynamic Welcome Section */}
        {user && (
          <section
            className="glass-card rounded-xl p-3 flex flex-col sm:flex-row items-center gap-3 animate-fade-in backdrop-blur-md bg-white/30 border border-white/20 shadow-md"
            style={{ maxWidth: 480 }}
          >
            <div className="relative flex-shrink-0">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name + " avatar"}
                  className="w-12 h-12 rounded-xl object-cover border border-primary/20 shadow"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center border border-primary/20 shadow">
                  <span className="text-white font-bold text-lg">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              )}
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-status-high flex items-center justify-center shadow">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
            </div>
            <div className="flex flex-col justify-center min-w-0 flex-1">
              <span className="text-xs text-muted-foreground font-medium truncate">
                {getGreeting()} {user.name}
                {user.role && (
                  <span className="ml-1 text-accent font-semibold">({user.role.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())})</span>
                )}
              </span>
              <span className="text-xs text-muted-foreground truncate">
                {user.email}
              </span>
              <span className="text-sm text-foreground mt-2">Welcome back! Here are some quick actions to get started:</span>
              <div className="flex gap-2 mt-2">
                <Button size="sm" variant="secondary" onClick={() => navigate('/tasks')}>
                  View Tasks
                </Button>
                <Button size="sm" variant="outline" onClick={() => navigate('/calendar')}>
                  Create Event
                </Button>
              </div>
            </div>
          </section>
        )}



        {/* Quick Actions - now above prioritized sections */}
        {(isCandidate || isSecretary || isFieldOfficer || isAdmin) && (
          <section className="animate-slide-up" style={{ animationDelay: '100ms' }}>
            <h2 className="section-title mb-3">Quick Actions</h2>
            <QuickActions canWrite={canWrite} />
          </section>
        )}

        {/* Prioritized: Today's Schedule & Pending Tasks side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Events - PRIORITY */}
          <section className="glass-card rounded-2xl border-2 border-accent/70 bg-accent/10 animate-slide-up relative" style={{ animationDelay: '120ms' }}>
            <div className="section-header flex items-center gap-2 mb-2">
              <h2 className="section-title">Today's Schedule</h2>
              <span className="ml-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-accent text-accent-foreground">PRIORITY</span>
              <Button variant="ghost" size="sm" onClick={() => navigate('/calendar')} className="press-effect ml-auto">
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {todaysEvents.length > 0 ? (
                todaysEvents.map((event, index) => (
                  <div key={event.id} style={{ animationDelay: `${index * 50}ms` }} className="animate-fade-in">
                    <EventCard event={event} compact={window.innerWidth < 640} />
                  </div>
                ))
              ) : (
                <div className="rounded-2xl p-8 text-center bg-muted/40">
                  <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-3">
                    <Calendar className="h-7 w-7 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground font-medium">No events scheduled for today</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">Tap "Add Event" to schedule one</p>
                </div>
              )}
            </div>
          </section>

          {/* Stats - show as card next to schedule */}
          {pendingTasks.length > 0 && (
            <section className="glass-card rounded-2xl border-2 border-primary/70 bg-primary/10 animate-slide-up relative" style={{ animationDelay: '140ms' }}>
              <div className="section-header flex items-center gap-2 mb-2">
                <h2 className="section-title">Campaign Stats</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <StatCard title="Wards Visited" value={`${statsData.wardsVisited}/${statsData.totalWards}`} subtitle="67% coverage" icon={MapPin} trend={{ value: 8, isPositive: true }} delay={0} />
                <StatCard title="Total Events" value={statsData.totalEvents} subtitle="This month" icon={Calendar} delay={1} />
                <StatCard title="Est. Attendance" value={statsData.totalAttendance} subtitle="All events" icon={Users} trend={{ value: 12, isPositive: true }} delay={2} />
                <StatCard title="Tasks" value={`${statsData.completedTasks}/${statsData.completedTasks + statsData.pendingTasks}`} subtitle="Completed" icon={CheckSquare} delay={3} />
              </div>
            </section>
          )}
        </div>

        {/* Stats - Collapsible on mobile */}
        {(isCandidate || isSecretary) && (
          <div className="lg:grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            <details className="block lg:hidden mb-2">
              <summary className="cursor-pointer font-semibold text-foreground py-2 px-3 rounded-lg bg-muted/40">Show Stats</summary>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <StatCard title="Wards Visited" value={`${statsData.wardsVisited}/${statsData.totalWards}`} subtitle="67% coverage" icon={MapPin} trend={{ value: 8, isPositive: true }} delay={0} />
                <StatCard title="Total Events" value={statsData.totalEvents} subtitle="This month" icon={Calendar} delay={1} />
                <StatCard title="Est. Attendance" value={statsData.totalAttendance} subtitle="All events" icon={Users} trend={{ value: 12, isPositive: true }} delay={2} />
                <StatCard title="Tasks" value={`${statsData.completedTasks}/${statsData.completedTasks + statsData.pendingTasks}`} subtitle="Completed" icon={CheckSquare} delay={3} />
              </div>
            </details>
            <div className="hidden lg:grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Wards Visited" value={`${statsData.wardsVisited}/${statsData.totalWards}`} subtitle="67% coverage" icon={MapPin} trend={{ value: 8, isPositive: true }} delay={0} />
              <StatCard title="Total Events" value={statsData.totalEvents} subtitle="This month" icon={Calendar} delay={1} />
              <StatCard title="Est. Attendance" value={statsData.totalAttendance} subtitle="All events" icon={Users} trend={{ value: 12, isPositive: true }} delay={2} />
              <StatCard title="Tasks" value={`${statsData.completedTasks}/${statsData.completedTasks + statsData.pendingTasks}`} subtitle="Completed" icon={CheckSquare} delay={3} />
            </div>
          </div>
        )}



        {/* Chart Section - Collapsible on mobile */}
        {(isCandidate || isSecretary) && (
          <details className="block lg:hidden">
            <summary className="cursor-pointer font-semibold text-foreground py-2 px-3 rounded-lg bg-muted/40">Show Engagement Chart</summary>
            <section className="animate-slide-up mt-2" style={{ animationDelay: '150ms' }}>
              <WardEngagementChart wards={mockWards} />
            </section>
          </details>
        )}
        {(isCandidate || isSecretary) && (
          <section className="hidden lg:block animate-slide-up" style={{ animationDelay: '150ms' }}>
            <WardEngagementChart wards={mockWards} />
          </section>
        )}

        {/* Removed duplicate grid for Today's Schedule and Pending Tasks */}

        {/* Ward Heatmap - Collapsible on mobile */}
        {(isCandidate || isSecretary || isFieldOfficer) && (
          <details className="block lg:hidden">
            <summary className="cursor-pointer font-semibold text-foreground py-2 px-3 rounded-lg bg-muted/40">Show Ward Heatmap</summary>
            <section className="animate-slide-up mt-2" style={{ animationDelay: '300ms' }}>
              <WardHeatmap 
                wards={mockWards} 
                onWardClick={(ward) => navigate('/wards', { state: { selectedWard: ward.id } })}
              />
            </section>
          </details>
        )}
        {(isCandidate || isSecretary || isFieldOfficer) && (
          <section className="hidden lg:block animate-slide-up" style={{ animationDelay: '300ms' }}>
            <WardHeatmap 
              wards={mockWards} 
              onWardClick={(ward) => navigate('/wards', { state: { selectedWard: ward.id } })}
            />
          </section>
        )}
      </div>
    </AppLayout>
  );
}