import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { WardHeatmap } from '@/components/wards/WardHeatmap';
import { WardDetailCard } from '@/components/wards/WardDetailCard';
import { mockWards } from '@/data/mockData';
import { Ward } from '@/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function WardsPage() {
  const { user } = useAuth();
  const isSecretary = user?.role === 'secretary';
  const isAdmin = user?.role === 'admin';
  const canWrite = isSecretary || isAdmin;
  const [selectedWard, setSelectedWard] = useState<Ward | null>(null);

  // Prepare chart data
  const attendanceData = mockWards
    .filter(w => w.eventsHeld > 0)
    .sort((a, b) => b.estimatedAttendance - a.estimatedAttendance)
    .slice(0, 6)
    .map(w => ({
      name: w.name.length > 10 ? w.name.substring(0, 10) + '...' : w.name,
      attendance: w.estimatedAttendance,
    }));

  const engagementData = [
    { name: 'High', value: mockWards.filter(w => w.engagement === 'high').length, color: 'hsl(142, 70%, 40%)' },
    { name: 'Medium', value: mockWards.filter(w => w.engagement === 'medium').length, color: 'hsl(38, 92%, 50%)' },
    { name: 'Low', value: mockWards.filter(w => w.engagement === 'low').length, color: 'hsl(0, 72%, 51%)' },
  ];

  const totalAttendance = mockWards.reduce((sum, w) => sum + w.estimatedAttendance, 0);
  const totalEvents = mockWards.reduce((sum, w) => sum + w.eventsHeld, 0);
  const avgPerEvent = totalEvents > 0 ? Math.round(totalAttendance / totalEvents) : 0;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in px-2 sm:px-4 md:px-8 lg:px-16">
        {/* Summary stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-lg border border-border p-4 shadow-card">
            <p className="text-sm text-muted-foreground">Total Wards</p>
            <p className="text-2xl font-bold text-foreground leading-tight tracking-tight">{mockWards.length}</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4 shadow-card">
            <p className="text-sm text-muted-foreground">Wards Visited</p>
            <p className="text-2xl font-bold text-foreground leading-tight tracking-tight">
              {mockWards.filter(w => w.eventsHeld > 0).length}
            </p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4 shadow-card">
            <p className="text-sm text-muted-foreground">Total Attendance</p>
            <p className="text-2xl font-bold text-foreground leading-tight tracking-tight">{totalAttendance.toLocaleString()}</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4 shadow-card">
            <p className="text-sm text-muted-foreground">Avg per Event</p>
            <p className="text-2xl font-bold text-foreground leading-tight tracking-tight">{avgPerEvent}</p>
          </div>
        </div>

        {/* Heatmap */}
        <WardHeatmap wards={mockWards} onWardClick={canWrite ? setSelectedWard : undefined} />

        {/* Selected ward detail */}
        {selectedWard && (
          <WardDetailCard ward={selectedWard} onClose={() => setSelectedWard(null)} />
        )}

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Attendance by Ward */}
          <div className="bg-card rounded-lg border border-border p-4 shadow-card">
            <h3 className="text-lg font-bold text-foreground mb-4 leading-tight tracking-tight">Top Wards by Attendance</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={80} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="attendance" fill="hsl(220, 60%, 25%)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Engagement Distribution */}
          <div className="bg-card rounded-lg border border-border p-4 shadow-card">
            <h3 className="text-lg font-bold text-foreground mb-4 leading-tight tracking-tight">Engagement Distribution</h3>
            <div className="h-64 flex items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={engagementData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {engagementData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Ward List */}
        <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="text-lg font-bold text-foreground leading-tight tracking-tight">All Wards</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-3 text-sm font-semibold text-muted-foreground leading-tight">Ward</th>
                  <th className="text-left p-3 text-sm font-semibold text-muted-foreground leading-tight">Events</th>
                  <th className="text-left p-3 text-sm font-semibold text-muted-foreground leading-tight">Attendance</th>
                  <th className="text-left p-3 text-sm font-semibold text-muted-foreground leading-tight">Engagement</th>
                  <th className="text-left p-3 text-sm font-semibold text-muted-foreground leading-tight">Last Visit</th>
                </tr>
              </thead>
              <tbody>
                {mockWards.map((ward) => (
                  <tr 
                    key={ward.id} 
                    className="border-t border-border hover:bg-muted/30 cursor-pointer transition-colors"
                    onClick={() => setSelectedWard(ward)}
                  >
                    <td className="p-3 font-semibold text-foreground leading-tight">{ward.name}</td>
                    <td className="p-3 text-muted-foreground">{ward.eventsHeld}</td>
                    <td className="p-3 text-muted-foreground">{ward.estimatedAttendance.toLocaleString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                        ward.engagement === 'high' ? 'status-high' :
                        ward.engagement === 'medium' ? 'status-medium' : 'status-low'
                      }`}>
                        {ward.engagement}
                      </span>
                    </td>
                    <td className="p-3 text-muted-foreground">
                      {ward.lastVisit ? new Date(ward.lastVisit).toLocaleDateString() : 'Not visited'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
