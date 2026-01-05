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
import candidatePortrait from '@/assets/candidate-portrait.png';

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

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Candidate Welcome Section */}
        {isCandidate && (
          <section className="glass-card rounded-2xl p-5 animate-fade-in">
            <div className="flex items-center gap-5">
              <div className="relative">
                <img 
                  src={candidatePortrait} 
                  alt="Dido Raso" 
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-primary/20 shadow-lg"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-status-high flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">{getGreeting()}</p>
                <h2 className="text-xl font-bold text-foreground">Hon. Dido Ali Raso</h2>
                <p className="text-muted-foreground text-sm mt-1">Member of Parliament, Saku Constituency</p>
              </div>
            </div>
          </section>
        )}

        {/* Stats */}
        {(isCandidate || isSecretary) && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Wards Visited"
              value={`${statsData.wardsVisited}/${statsData.totalWards}`}
              subtitle="67% coverage"
              icon={MapPin}
              trend={{ value: 8, isPositive: true }}
              delay={0}
            />
            <StatCard
              title="Total Events"
              value={statsData.totalEvents}
              subtitle="This month"
              icon={Calendar}
              delay={1}
            />
            <StatCard
              title="Est. Attendance"
              value={statsData.totalAttendance}
              subtitle="All events"
              icon={Users}
              trend={{ value: 12, isPositive: true }}
              delay={2}
            />
            <StatCard
              title="Tasks"
              value={`${statsData.completedTasks}/${statsData.completedTasks + statsData.pendingTasks}`}
              subtitle="Completed"
              icon={CheckSquare}
              delay={3}
            />
          </div>
        )}

        {/* Quick Actions */}
        {(isCandidate || isSecretary || isFieldOfficer) && (
          <section className="animate-slide-up" style={{ animationDelay: '100ms' }}>
            <h2 className="section-title mb-3">Quick Actions</h2>
            <QuickActions />
          </section>
        )}

        {/* Chart Section */}
        {(isCandidate || isSecretary) && (
          <section className="animate-slide-up" style={{ animationDelay: '150ms' }}>
            <WardEngagementChart wards={mockWards} />
          </section>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Today's Events */}
          <section className="animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="section-header">
              <h2 className="section-title">Today's Schedule</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/calendar')} className="press-effect">
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {todaysEvents.length > 0 ? (
                todaysEvents.map((event, index) => (
                  <div key={event.id} style={{ animationDelay: `${index * 50}ms` }} className="animate-fade-in">
                    <EventCard event={event} />
                  </div>
                ))
              ) : (
                <div className="glass-card rounded-2xl p-8 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-3">
                    <Calendar className="h-7 w-7 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground font-medium">No events scheduled for today</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">Tap "Add Event" to schedule one</p>
                </div>
              )}
            </div>
          </section>

          {/* Pending Tasks */}
          <section className="animate-slide-up" style={{ animationDelay: '250ms' }}>
            <div className="section-header">
              <h2 className="section-title">Pending Tasks</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/tasks')} className="press-effect">
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {pendingTasks.length > 0 ? (
                pendingTasks.map((task, index) => (
                  <div key={task.id} style={{ animationDelay: `${index * 50}ms` }} className="animate-fade-in">
                    <TaskCard task={task} />
                  </div>
                ))
              ) : (
                <div className="glass-card rounded-2xl p-8 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-status-high/10 flex items-center justify-center mx-auto mb-3">
                    <CheckSquare className="h-7 w-7 text-status-high" />
                  </div>
                  <p className="text-foreground font-medium">All tasks completed!</p>
                  <p className="text-sm text-muted-foreground mt-1">Great work keeping up with your tasks</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Ward Heatmap */}
        {(isCandidate || isSecretary || isFieldOfficer) && (
          <section className="animate-slide-up" style={{ animationDelay: '300ms' }}>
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