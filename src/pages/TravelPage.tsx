import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockTravelSchedule, mockEvents } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Car, Clock, MapPin, User, Calendar, Moon } from 'lucide-react';
import { TravelSchedule } from '@/types';

export default function TravelPage() {
  const [schedules, setSchedules] = useState<TravelSchedule[]>(mockTravelSchedule);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddSchedule = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newSchedule: TravelSchedule = {
      id: Date.now().toString(),
      destination: formData.get('destination') as string,
      departureTime: formData.get('departure') as string,
      estimatedArrival: formData.get('arrival') as string,
      distance: formData.get('distance') as string,
      driver: formData.get('driver') as string,
      vehicle: formData.get('vehicle') as string,
      overnight: formData.get('overnight') === 'on',
    };
    setSchedules([...schedules, newSchedule]);
    setIsDialogOpen(false);
  };

  const formatDateTime = (dateTimeStr: string) => {
    const date = new Date(dateTimeStr);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground leading-snug">Manage travel logistics for campaign events</p>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Trip
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Add Travel Schedule</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddSchedule} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input id="destination" name="destination" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="departure">Departure</Label>
                    <Input id="departure" name="departure" type="datetime-local" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="arrival">Est. Arrival</Label>
                    <Input id="arrival" name="arrival" type="datetime-local" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="distance">Distance</Label>
                  <Input id="distance" name="distance" placeholder="e.g., 180 km" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="driver">Driver</Label>
                    <Input id="driver" name="driver" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicle">Vehicle</Label>
                    <Input id="vehicle" name="vehicle" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="overnight">Overnight stay</Label>
                  <Switch id="overnight" name="overnight" />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Add Trip</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Travel schedule list */}
        <div className="space-y-4">
          {schedules.length > 0 ? (
            schedules.map(schedule => {
              const departure = formatDateTime(schedule.departureTime);
              const arrival = formatDateTime(schedule.estimatedArrival);
              
              return (
                <div 
                  key={schedule.id} 
                  className="bg-card rounded-lg border border-border p-5 shadow-card hover:shadow-card-hover transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                        <Car className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground leading-tight tracking-tight">{schedule.destination}</h3>
                        <p className="text-sm text-muted-foreground leading-snug">{schedule.distance}</p>
                      </div>
                    </div>
                    {schedule.overnight && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-secondary/20 rounded text-sm text-secondary-foreground">
                        <Moon className="h-4 w-4" />
                        Overnight
                      </div>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">Departure</p>
                        <p className="font-semibold text-foreground leading-tight">{departure.date} at {departure.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">Arrival</p>
                        <p className="font-semibold text-foreground leading-tight">{arrival.date} at {arrival.time}</p>
                      </div>
                    </div>
                    {schedule.driver && (
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-muted-foreground">Driver</p>
                          <p className="font-semibold text-foreground leading-tight">{schedule.driver}</p>
                        </div>
                      </div>
                    )}
                    {schedule.vehicle && (
                      <div className="flex items-center gap-2 text-sm">
                        <Car className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-muted-foreground">Vehicle</p>
                          <p className="font-semibold text-foreground leading-tight">{schedule.vehicle}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-card rounded-lg border border-border p-8 text-center">
              <Car className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground leading-snug">No travel schedules yet</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
