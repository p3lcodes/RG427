import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { EventCard } from '@/components/dashboard/EventCard';
import { TaskCard } from '@/components/dashboard/TaskCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { WardHeatmap } from '@/components/wards/WardHeatmap';
import { mockEvents, mockTasks, mockWards, statsData } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { MapPin, Calendar, Users, CheckSquare, ArrowRight } from 'lucide-react';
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
      <div className="space-y-6 animate-fade-in">
        {/* Candidate Welcome Section */}
        {isCandidate && (
          <section className="bg-card rounded-xl border border-border p-5 shadow-card">
            <div className="flex items-center gap-5">
              <img 
                src={candidatePortrait} 
                alt="Dido Raso" 
                className="w-20 h-20 rounded-xl object-cover border-2 border-primary/20"
              />
              <div>
                <p className="text-muted-foreground text-sm">{getGreeting()}</p>
                <h2 className="text-xl font-semibold text-foreground">Hon. Dido Ali Raso</h2>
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
            />
            <StatCard
              title="Total Events"
              value={statsData.totalEvents}
              subtitle="This month"
              icon={Calendar}
            />
            <StatCard
              title="Est. Attendance"
              value={statsData.totalAttendance.toLocaleString()}
              subtitle="All events"
              icon={Users}
              trend={{ value: 12, isPositive: true }}
            />
            <StatCard
              title="Tasks"
              value={`${statsData.completedTasks}/${statsData.completedTasks + statsData.pendingTasks}`}
              subtitle="Completed"
              icon={CheckSquare}
            />
          </div>
        )}

        {/* Quick Actions */}
        {(isCandidate || isSecretary || isFieldOfficer) && (
          <section>
            <h2 className="text-base font-semibold text-foreground mb-3">Quick Actions</h2>
            <QuickActions />
          </section>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Today's Events */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold text-foreground">Today's Schedule</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/calendar')}>
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {todaysEvents.length > 0 ? (
                todaysEvents.map(event => (
                  <EventCard key={event.id} event={event} />
                ))
              ) : (
                <div className="bg-card rounded-lg border border-border p-6 text-center">
                  <Calendar className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">No events scheduled for today</p>
                </div>
              )}
            </div>
          </section>

          {/* Pending Tasks */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold text-foreground">Pending Tasks</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/tasks')}>
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {pendingTasks.length > 0 ? (
                pendingTasks.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))
              ) : (
                <div className="bg-card rounded-lg border border-border p-6 text-center">
                  <CheckSquare className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">All tasks completed!</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Ward Heatmap */}
        {(isCandidate || isSecretary || isFieldOfficer) && (
          <section>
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
