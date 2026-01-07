import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  Image, 
  Video, 
  Grid, 
  List, 
  Search, 
  Upload, 
  Calendar, 
  MapPin, 
  Filter,
  Download,
  Eye
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

// Import campaign media
import rallySaku from '@/assets/media/rally-saku-2024.jpg';
import communityMeeting from '@/assets/media/community-meeting-marsabit.jpg';
import eldersMeeting from '@/assets/media/elders-meeting.jpg';
import developmentProject from '@/assets/media/development-project.jpg';
import { albumImages } from '@/data/albumImages';

interface MediaItem {
  id: string;
  type: 'photo' | 'video';
  title: string;
  src: string;
  date: string;
  ward: string;
  eventType: string;
  description: string;
}

const mediaItems: MediaItem[] = [
  ...albumImages.map((img, idx) => ({
    id: `album-${idx}`,
    type: 'photo',
    title: `Campaign Album ${idx + 1}`,
    src: img,
    date: '',
    ward: '',
    eventType: 'Album',
    description: 'Campaign album image',
  })),
  {
    id: '1',
    type: 'photo',
    title: 'Saku Rally 2024',
    src: rallySaku,
    date: '2024-11-15',
    ward: 'Saku',
    eventType: 'Rally',
    description: 'Campaign rally in Saku with thousands of supporters',
  },
  {
    id: '2',
    type: 'photo',
    title: 'Community Meeting - Marsabit',
    src: communityMeeting,
    date: '2024-10-20',
    ward: 'Marsabit Central',
    eventType: 'Meeting',
    description: 'Addressing community concerns at town hall meeting',
  },
  {
    id: '3',
    type: 'photo',
    title: 'Elders Consultation',
    src: eldersMeeting,
    date: '2024-09-10',
    ward: 'Sagante',
    eventType: 'Meeting',
    description: 'Meeting with community elders on development priorities',
  },
  {
    id: '4',
    type: 'photo',
    title: 'Development Project Groundbreaking',
    src: developmentProject,
    date: '2024-08-25',
    ward: 'Karare',
    eventType: 'Development',
    description: 'Official groundbreaking ceremony for new infrastructure project',
  },
];

const eventTypes = ['All', 'Rally', 'Meeting', 'Development', 'Interview'];
const wards = ['All', 'Saku', 'Marsabit Central', 'Sagante', 'Karare', 'Gadamoji'];

export default function MediaLibraryPage() {
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEventType, setSelectedEventType] = useState('All');
  const [selectedWard, setSelectedWard] = useState('All');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  const canUpload = user?.role === 'secretary' || user?.role === 'field_officer' || user?.role === 'candidate';

  const filteredMedia = mediaItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEventType = selectedEventType === 'All' || item.eventType === selectedEventType;
    const matchesWard = selectedWard === 'All' || item.ward === selectedWard;
    return matchesSearch && matchesEventType && matchesWard;
  });

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-foreground leading-tight tracking-tight">Media Library</h1>
            <p className="text-sm text-muted-foreground leading-snug">Internal campaign photos and videos</p>
          </div>
          {canUpload && (
            <Button className="gap-2">
              <Upload className="h-4 w-4" />
              Upload Media
            </Button>
          )}
        </div>

        {/* Filters */}
        <Card className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search media..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <select 
                  className="text-sm border border-border rounded-md px-3 py-2 bg-background"
                  value={selectedEventType}
                  onChange={(e) => setSelectedEventType(e.target.value)}
                >
                  {eventTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                <select 
                  className="text-sm border border-border rounded-md px-3 py-2 bg-background"
                  value={selectedWard}
                  onChange={(e) => setSelectedWard(e.target.value)}
                >
                  {wards.map(ward => (
                    <option key={ward} value={ward}>{ward === 'All' ? 'All Wards' : ward}</option>
                  ))}
                </select>
                {canWrite && (
                  <Button variant="primary" onClick={handleUpload}>
                    <Upload className="mr-2 h-4 w-4" /> Upload Media
                  </Button>
                )}
              </div>
            </div>
            <div className="flex border border-border rounded-md overflow-hidden">
              <button 
                className={`p-2 ${viewMode === 'grid' ? 'bg-accent' : 'bg-background hover:bg-accent/50'}`}
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button 
                className={`p-2 ${viewMode === 'list' ? 'bg-accent' : 'bg-background hover:bg-accent/50'}`}
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Card>

        {/* Media Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all" className="gap-2">
              All <Badge variant="secondary" className="ml-1">{mediaItems.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="photos" className="gap-2">
              <Image className="h-4 w-4" />
              Photos
            </TabsTrigger>
            <TabsTrigger value="videos" className="gap-2">
              <Video className="h-4 w-4" />
              Videos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-4">
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredMedia.map(item => (
                  <Card 
                    key={item.id} 
                    className="overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
                    onClick={() => setSelectedMedia(item)}
                  >
                    <div className="aspect-video relative">
                      <img 
                        src={item.src} 
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-foreground/20">
                          <Video className="h-8 w-8 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold text-sm text-foreground truncate leading-tight">{item.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">{item.eventType}</Badge>
                        <span className="text-xs text-muted-foreground">{item.ward}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredMedia.map(item => (
                  <Card 
                    key={item.id} 
                    className="p-3 flex gap-4 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
                    onClick={() => setSelectedMedia(item)}
                  >
                    <img 
                      src={item.src} 
                      alt={item.title}
                      className="w-24 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1 leading-snug">{item.description}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(item.date).toLocaleDateString()}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {item.ward}
                        </span>
                        <Badge variant="outline" className="text-xs">{item.eventType}</Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="photos" className="mt-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredMedia.filter(i => i.type === 'photo').map(item => (
                <Card 
                  key={item.id} 
                  className="overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
                  onClick={() => setSelectedMedia(item)}
                >
                  <div className="aspect-video">
                    <img 
                      src={item.src} 
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm text-foreground truncate leading-tight">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-snug">{item.ward}</p>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="videos" className="mt-4">
            <div className="bg-muted/50 rounded-lg p-8 text-center">
              <Video className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No videos uploaded yet</p>
              {canUpload && (
                <Button variant="outline" className="mt-4 gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Video
                </Button>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Media Preview Modal */}
        {selectedMedia && (
          <div 
            className="fixed inset-0 bg-foreground/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMedia(null)}
          >
            <Card 
              className="max-w-3xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedMedia.src} 
                alt={selectedMedia.title}
                className="w-full aspect-video object-cover"
              />
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-foreground leading-tight tracking-tight">{selectedMedia.title}</h2>
                    <p className="text-muted-foreground mt-1 leading-snug">{selectedMedia.description}</p>
                  </div>
                  <Button variant="outline" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-3 mt-4">
                  <Badge variant="secondary" className="gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(selectedMedia.date).toLocaleDateString()}
                  </Badge>
                  <Badge variant="secondary" className="gap-1">
                    <MapPin className="h-3 w-3" />
                    {selectedMedia.ward}
                  </Badge>
                  <Badge variant="outline">{selectedMedia.eventType}</Badge>
                </div>
                <div className="flex gap-2 mt-5">
                  <Button variant="outline" className="flex-1" onClick={() => setSelectedMedia(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Internal Use Notice */}
        <Card className="p-4 bg-muted/50 border-dashed">
          <p className="text-sm text-muted-foreground text-center">
            <strong>Internal Use Only</strong> — This media library is for campaign team reference only. 
            Media should not be shared publicly without authorization.
          </p>
        </Card>
      </div>
    </AppLayout>
  );
}
