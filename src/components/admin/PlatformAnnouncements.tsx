
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Megaphone, Plus, Eye, Edit, Trash2, Calendar, Users } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';

interface Announcement {
  id: number;
  title: string;
  message: string;
  targetRole: string;
  scope: string;
  status: string;
  createdDate: string;
  expiryDate: string;
  views: number;
  clicks: number;
}

export const PlatformAnnouncements = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: 1,
      title: 'Hostel Fee Due Date Extended',
      message: 'The deadline for hostel fee payment has been extended to January 31st, 2024. Students can pay online or at the admin office.',
      targetRole: 'Students',
      scope: 'All Blocks',
      status: 'Active',
      createdDate: '2024-01-10',
      expiryDate: '2024-01-31',
      views: 1250,
      clicks: 89
    },
    {
      id: 2,
      title: 'Monthly Warden Meeting',
      message: 'All wardens are requested to attend the monthly coordination meeting scheduled for January 20th at 2 PM in the main conference room.',
      targetRole: 'Wardens',
      scope: 'All Wardens',
      status: 'Scheduled',
      createdDate: '2024-01-15',
      expiryDate: '2024-01-20',
      views: 24,
      clicks: 18
    },
    {
      id: 3,
      title: 'Maintenance Work - Block A',
      message: 'Electrical maintenance work will be conducted in Block A from 9 AM to 5 PM on January 18th. Power supply may be intermittent.',
      targetRole: 'Students',
      scope: 'Block A',
      status: 'Active',
      createdDate: '2024-01-12',
      expiryDate: '2024-01-19',
      views: 340,
      clicks: 25
    }
  ]);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [newAnnouncement, setNewAnnouncement] = useState<Partial<Announcement>>({});
  const { toast } = useToast();

  const handleAddAnnouncement = () => {
    if (!newAnnouncement.title || !newAnnouncement.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const announcement: Announcement = {
      id: Math.max(...announcements.map(a => a.id)) + 1,
      title: newAnnouncement.title || '',
      message: newAnnouncement.message || '',
      targetRole: newAnnouncement.targetRole || 'Students',
      scope: newAnnouncement.scope || 'All Blocks',
      status: 'Active',
      createdDate: new Date().toISOString().split('T')[0],
      expiryDate: newAnnouncement.expiryDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      views: 0,
      clicks: 0
    };

    setAnnouncements([...announcements, announcement]);
    setNewAnnouncement({});
    setIsAddDialogOpen(false);
    toast({
      title: "Announcement Created",
      description: `"${announcement.title}" has been created successfully.`
    });
  };

  const handleEditAnnouncement = () => {
    if (!selectedAnnouncement) return;

    setAnnouncements(announcements.map(announcement => 
      announcement.id === selectedAnnouncement.id ? selectedAnnouncement : announcement
    ));
    setIsEditDialogOpen(false);
    toast({
      title: "Announcement Updated",
      description: `"${selectedAnnouncement.title}" has been updated successfully.`
    });
  };

  const handleDeleteAnnouncement = () => {
    if (!selectedAnnouncement) return;

    setAnnouncements(announcements.filter(announcement => announcement.id !== selectedAnnouncement.id));
    setIsDeleteDialogOpen(false);
    setSelectedAnnouncement(null);
    toast({
      title: "Announcement Deleted",
      description: `"${selectedAnnouncement.title}" has been deleted successfully.`
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Platform Announcements</h1>
          <p className="text-muted-foreground">Manage global announcements for students and wardens</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Announcement
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Announcements</CardTitle>
            <Megaphone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{announcements.length}</div>
            <p className="text-xs text-muted-foreground">3 created this week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{announcements.filter(a => a.status === 'Active').length}</div>
            <p className="text-xs text-muted-foreground">Currently visible</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{announcements.reduce((sum, a) => sum + a.views, 0).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7.2%</div>
            <p className="text-xs text-muted-foreground">Click through rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Announcements List */}
      <Card>
        <CardHeader>
          <CardTitle>All Announcements</CardTitle>
          <CardDescription>Manage and track announcement performance</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title & Message</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {announcements.map((announcement) => (
                <TableRow key={announcement.id}>
                  <TableCell>
                    <div className="max-w-md">
                      <div className="font-medium">{announcement.title}</div>
                      <div className="text-sm text-muted-foreground line-clamp-2">
                        {announcement.message}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant="outline">{announcement.targetRole}</Badge>
                      <div className="text-xs text-muted-foreground">{announcement.scope}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={announcement.status === 'Active' ? 'default' : 'secondary'}
                      className={
                        announcement.status === 'Active' 
                          ? 'bg-green-500' 
                          : announcement.status === 'Scheduled'
                          ? 'bg-blue-500'
                          : 'bg-gray-500'
                      }
                    >
                      {announcement.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {announcement.views}
                      </div>
                      <div className="text-muted-foreground">
                        {announcement.clicks} clicks
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>Created: {announcement.createdDate}</div>
                      <div className="text-muted-foreground">
                        Expires: {announcement.expiryDate}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="View"
                        onClick={() => {
                          setSelectedAnnouncement(announcement);
                          setIsViewDialogOpen(true);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="Edit"
                        onClick={() => {
                          setSelectedAnnouncement(announcement);
                          setIsEditDialogOpen(true);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-red-600" 
                        title="Delete"
                        onClick={() => {
                          setSelectedAnnouncement(announcement);
                          setIsDeleteDialogOpen(true);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Announcement Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Create New Announcement</DialogTitle>
            <DialogDescription>
              Create a new announcement to notify students and wardens
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Title</Label>
              <Input 
                id="title" 
                placeholder="Announcement title"
                value={newAnnouncement.title || ''}
                onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea 
                id="message" 
                placeholder="Enter your announcement message here..."
                rows={4}
                value={newAnnouncement.message || ''}
                onChange={(e) => setNewAnnouncement({...newAnnouncement, message: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="targetRole">Target Audience</Label>
                <Select value={newAnnouncement.targetRole} onValueChange={(value) => setNewAnnouncement({...newAnnouncement, targetRole: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Students">Students Only</SelectItem>
                    <SelectItem value="Wardens">Wardens Only</SelectItem>
                    <SelectItem value="All Users">All Users</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="scope">Scope</Label>
                <Select value={newAnnouncement.scope} onValueChange={(value) => setNewAnnouncement({...newAnnouncement, scope: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select scope" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Blocks">All Blocks</SelectItem>
                    <SelectItem value="Block A">Block A</SelectItem>
                    <SelectItem value="Block B">Block B</SelectItem>
                    <SelectItem value="Block C">Block C</SelectItem>
                    <SelectItem value="Specific Year">Specific Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="expiry">Expiry Date</Label>
              <Input 
                id="expiry" 
                type="date"
                value={newAnnouncement.expiryDate || ''}
                onChange={(e) => setNewAnnouncement({...newAnnouncement, expiryDate: e.target.value})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddAnnouncement}>Create Announcement</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Announcement Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Announcement</DialogTitle>
          </DialogHeader>
          {selectedAnnouncement && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="editTitle">Title</Label>
                <Input 
                  id="editTitle" 
                  value={selectedAnnouncement.title}
                  onChange={(e) => setSelectedAnnouncement({...selectedAnnouncement, title: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="editMessage">Message</Label>
                <Textarea 
                  id="editMessage" 
                  rows={4}
                  value={selectedAnnouncement.message}
                  onChange={(e) => setSelectedAnnouncement({...selectedAnnouncement, message: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="editTargetRole">Target Audience</Label>
                  <Select value={selectedAnnouncement.targetRole} onValueChange={(value) => setSelectedAnnouncement({...selectedAnnouncement, targetRole: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Students">Students Only</SelectItem>
                      <SelectItem value="Wardens">Wardens Only</SelectItem>
                      <SelectItem value="All Users">All Users</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="editScope">Scope</Label>
                  <Select value={selectedAnnouncement.scope} onValueChange={(value) => setSelectedAnnouncement({...selectedAnnouncement, scope: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All Blocks">All Blocks</SelectItem>
                      <SelectItem value="Block A">Block A</SelectItem>
                      <SelectItem value="Block B">Block B</SelectItem>
                      <SelectItem value="Block C">Block C</SelectItem>
                      <SelectItem value="Specific Year">Specific Year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="editExpiry">Expiry Date</Label>
                <Input 
                  id="editExpiry" 
                  type="date"
                  value={selectedAnnouncement.expiryDate}
                  onChange={(e) => setSelectedAnnouncement({...selectedAnnouncement, expiryDate: e.target.value})}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditAnnouncement}>Update Announcement</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Announcement Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Announcement Details</DialogTitle>
          </DialogHeader>
          {selectedAnnouncement && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">{selectedAnnouncement.title}</h3>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline">{selectedAnnouncement.targetRole}</Badge>
                  <Badge variant="outline">{selectedAnnouncement.scope}</Badge>
                  <Badge className={
                    selectedAnnouncement.status === 'Active' 
                      ? 'bg-green-500' 
                      : selectedAnnouncement.status === 'Scheduled'
                      ? 'bg-blue-500'
                      : 'bg-gray-500'
                  }>
                    {selectedAnnouncement.status}
                  </Badge>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p>{selectedAnnouncement.message}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Created:</span> {selectedAnnouncement.createdDate}
                </div>
                <div>
                  <span className="font-medium">Expires:</span> {selectedAnnouncement.expiryDate}
                </div>
                <div>
                  <span className="font-medium">Views:</span> {selectedAnnouncement.views}
                </div>
                <div>
                  <span className="font-medium">Clicks:</span> {selectedAnnouncement.clicks}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsViewDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Announcement</DialogTitle>
          </DialogHeader>
          <p>Are you sure you want to delete this announcement? This action cannot be undone.</p>
          {selectedAnnouncement && (
            <div className="bg-red-50 p-3 rounded border border-red-200">
              <p className="font-medium">{selectedAnnouncement.title}</p>
              <p className="text-sm text-red-600">{selectedAnnouncement.targetRole} • {selectedAnnouncement.scope}</p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteAnnouncement}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
