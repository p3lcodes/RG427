import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { TaskCard } from '@/components/dashboard/TaskCard';
import { mockTasks } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Filter } from 'lucide-react';
import { Task } from '@/types';

export default function TasksPage() {
  const { user } = useAuth();
  const isCandidate = user?.role === 'candidate';
  const isSecretary = user?.role === 'secretary';
  const isFieldOfficer = user?.role === 'field_officer';
  const isAdmin = user?.role === 'admin';
  const canWrite = isCandidate || isSecretary || isFieldOfficer || isAdmin;
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'in_progress' | 'done'>('all');

  const handleStatusChange = (taskId: string, status: Task['status']) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status } : task
    ));
  };

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newTask: Task = {
      id: Date.now().toString(),
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      deadline: formData.get('deadline') as string,
      ward: formData.get('ward') as string,
      assignedTo: formData.get('assignedTo') as string,
      assignedBy: '1',
      status: 'pending',
      priority: formData.get('priority') as Task['priority'],
    };
    setTasks([...tasks, newTask]);
    setIsDialogOpen(false);
  };

  const filteredTasks = filter === 'all' 
    ? tasks 
    : tasks.filter(task => task.status === filter);

  const taskCounts = {
    all: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in px-2 sm:px-4 md:px-8 lg:px-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)} className="w-full sm:w-auto">
            <TabsList>
              <TabsTrigger value="all">All ({taskCounts.all})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({taskCounts.pending})</TabsTrigger>
              <TabsTrigger value="in_progress">In Progress ({taskCounts.in_progress})</TabsTrigger>
              <TabsTrigger value="done">Done ({taskCounts.done})</TabsTrigger>
            </TabsList>
          </Tabs>
          
          {canWrite && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-lg font-bold leading-tight tracking-tight">Add New Task</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddTask} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-sm font-semibold leading-tight">Task Title</Label>
                    <Input id="title" name="title" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm font-semibold leading-tight">Description</Label>
                    <Textarea id="description" name="description" rows={3} required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="deadline" className="text-sm font-semibold leading-tight">Deadline</Label>
                      <Input id="deadline" name="deadline" type="date" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="priority" className="text-sm font-semibold leading-tight">Priority</Label>
                      <Select name="priority" defaultValue="medium">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ward" className="text-sm font-semibold leading-tight">Ward</Label>
                      <Input id="ward" name="ward" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="assignedTo" className="text-sm font-semibold leading-tight">Assign To</Label>
                      <Select name="assignedTo" defaultValue="3">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">Sarah Wanjiku</SelectItem>
                          <SelectItem value="3">James Ochieng</SelectItem>
                          <SelectItem value="4">Mary Njeri</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Add Task</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Task list */}
        <div className="space-y-3">
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onStatusChange={handleStatusChange}
              />
            ))
          ) : (
            <div className="bg-card rounded-lg border border-border p-8 text-center">
              <p className="text-muted-foreground leading-snug">No tasks found</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
