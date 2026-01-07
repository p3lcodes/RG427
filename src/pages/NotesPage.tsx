import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockNotes, mockWards } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, FileText, Mic, Calendar, MapPin } from 'lucide-react';
import { Note } from '@/types';
import { cn } from '@/lib/utils';

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [filterWard, setFilterWard] = useState<string>('all');

  const handleAddNote = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newNote: Note = {
      id: Date.now().toString(),
      content: formData.get('content') as string,
      type: 'text',
      ward: formData.get('ward') as string || undefined,
      date: new Date().toISOString().split('T')[0],
      createdBy: '1',
    };
    setNotes([newNote, ...notes]);
    setIsDialogOpen(false);
  };

  const filteredNotes = filterWard === 'all' 
    ? notes 
    : notes.filter(note => note.ward === filterWard);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Select value={filterWard} onValueChange={setFilterWard}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by ward" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Wards</SelectItem>
                {mockWards.map(ward => (
                  <SelectItem key={ward.id} value={ward.name}>{ward.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Note
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-lg font-bold leading-tight tracking-tight">Add Quick Note</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddNote} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="content" className="text-sm font-semibold leading-tight">Note</Label>
                  <Textarea 
                    id="content" 
                    name="content" 
                    rows={5} 
                    placeholder="Write your observation, feedback, or idea..."
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ward" className="text-sm font-semibold leading-tight">Ward (optional)</Label>
                  <Select name="ward">
                    <SelectTrigger>
                      <SelectValue placeholder="Select ward" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockWards.map(ward => (
                        <SelectItem key={ward.id} value={ward.name}>{ward.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Save Note</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Notes grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNotes.length > 0 ? (
            filteredNotes.map(note => (
              <div 
                key={note.id} 
                className="bg-card rounded-lg border border-border p-4 shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    note.type === 'voice' ? "bg-secondary/20" : "bg-accent"
                  )}>
                    {note.type === 'voice' ? (
                      <Mic className="h-4 w-4 text-secondary" />
                    ) : (
                      <FileText className="h-4 w-4 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(note.date).toLocaleDateString()}</span>
                      {note.ward && (
                        <>
                          <MapPin className="h-3 w-3 ml-2" />
                          <span>{note.ward}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-foreground leading-snug">{note.content}</p>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-card rounded-lg border border-border p-8 text-center">
              <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground leading-snug">No notes found</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
