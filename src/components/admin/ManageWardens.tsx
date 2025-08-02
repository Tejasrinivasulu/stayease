
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { User, Plus, Search, Edit, Trash2, Eye, RotateCcw, Shield, Download, FileText } from 'lucide-react';
import { exportToPDF, exportToExcel, exportWardensData } from '@/utils/exportUtils';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface Warden {
  id: number;
  name: string;
  email: string;
  phone: string;
  assignedHostel: string;
  status: 'Active' | 'Inactive';
  lastLogin: string;
  complaintsHandled: number;
  outpassesApproved: number;
}

const initialWardenData: Warden[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@stayease.com',
    phone: '+1 234-567-8901',
    assignedHostel: 'Block A - Boys',
    status: 'Active',
    lastLogin: '2024-01-15 09:30 AM',
    complaintsHandled: 45,
    outpassesApproved: 120
  },
  {
    id: 2,
    name: 'Sarah Smith',
    email: 'sarah.smith@stayease.com',
    phone: '+1 234-567-8902',
    assignedHostel: 'Block B - Girls',
    status: 'Active',
    lastLogin: '2024-01-15 08:15 AM',
    complaintsHandled: 32,
    outpassesApproved: 89
  },
  {
    id: 3,
    name: 'Mike Johnson',
    email: 'mike.johnson@stayease.com',
    phone: '+1 234-567-8903',
    assignedHostel: 'Block C - Boys',
    status: 'Inactive',
    lastLogin: '2024-01-10 02:45 PM',
    complaintsHandled: 28,
    outpassesApproved: 76
  }
];

export const ManageWardens = () => {
  const [wardenData, setWardenData] = useState<Warden[]>(initialWardenData);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedWarden, setSelectedWarden] = useState<Warden | null>(null);
  const [wardenToDelete, setWardenToDelete] = useState<Warden | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState<Omit<Warden, 'id' | 'lastLogin' | 'complaintsHandled' | 'outpassesApproved'>>({
    name: '',
    email: '',
    phone: '',
    assignedHostel: '',
    status: 'Active'
  });

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      assignedHostel: '',
      status: 'Active'
    });
  };

  const handleAddWarden = () => {
    if (!formData.name || !formData.email || !formData.assignedHostel) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const newWarden: Warden = {
      ...formData,
      id: Math.max(...wardenData.map(w => w.id)) + 1,
      lastLogin: 'Never',
      complaintsHandled: 0,
      outpassesApproved: 0
    };

    setWardenData(prev => [...prev, newWarden]);
    setIsAddDialogOpen(false);
    resetForm();
    toast({
      title: "Warden Added",
      description: `${formData.name} has been added successfully.`,
    });
  };

  const handleEditWarden = () => {
    if (!selectedWarden) return;

    const updatedWarden: Warden = {
      ...selectedWarden,
      ...formData,
    };

    setWardenData(prev => 
      prev.map(warden => 
        warden.id === selectedWarden.id ? updatedWarden : warden
      )
    );

    setIsEditDialogOpen(false);
    setSelectedWarden(null);
    resetForm();
    toast({
      title: "Warden Updated",
      description: `${formData.name} has been updated successfully.`,
    });
  };

  const handleDeleteWarden = () => {
    if (!wardenToDelete) return;

    setWardenData(prev => prev.filter(warden => warden.id !== wardenToDelete.id));
    setIsDeleteDialogOpen(false);
    setWardenToDelete(null);
    toast({
      title: "Warden Removed",
      description: `${wardenToDelete.name} has been removed successfully.`,
    });
  };

  const openEditDialog = (warden: Warden) => {
    setSelectedWarden(warden);
    setFormData({
      name: warden.name,
      email: warden.email,
      phone: warden.phone,
      assignedHostel: warden.assignedHostel,
      status: warden.status
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (warden: Warden) => {
    setWardenToDelete(warden);
    setIsDeleteDialogOpen(true);
  };

  const filteredWardens = wardenData.filter(warden =>
    warden.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    warden.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    warden.assignedHostel.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportWardensPDF = () => {
    const { data, headers, title } = exportWardensData();
    exportToPDF(data, headers, 'wardens_report', title);
    toast({
      title: "PDF Export Complete",
      description: "Wardens report has been exported to PDF successfully.",
    });
  };

  const exportWardensExcel = () => {
    const { data, headers, title } = exportWardensData();
    exportToExcel(data, headers, 'wardens_report', 'Wardens');
    toast({
      title: "Excel Export Complete",
      description: "Wardens report has been exported to Excel successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Manage Wardens</h1>
          <p className="text-muted-foreground">Add, edit, and manage warden accounts</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={exportWardensPDF} variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button onClick={exportWardensExcel} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { resetForm(); setIsAddDialogOpen(true); }}>
                <Plus className="h-4 w-4 mr-2" />
                Add New Warden
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Warden</DialogTitle>
                <DialogDescription>
                  Create a new warden account and assign to a hostel block.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name*</Label>
                  <Input 
                    id="name" 
                    placeholder="John Doe" 
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email*</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="john.doe@stayease.com" 
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input 
                    id="phone" 
                    placeholder="+1 234-567-8901" 
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="hostel">Assign Hostel*</Label>
                  <Select value={formData.assignedHostel} onValueChange={(value) => setFormData(prev => ({ ...prev, assignedHostel: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select hostel block" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Block A - Boys">Block A - Boys</SelectItem>
                      <SelectItem value="Block B - Girls">Block B - Girls</SelectItem>
                      <SelectItem value="Block C - Boys">Block C - Boys</SelectItem>
                      <SelectItem value="Block D - Girls">Block D - Girls</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddWarden}>Create Warden</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Wardens</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{wardenData.length}</div>
            <p className="text-xs text-muted-foreground">2 added this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Wardens</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {wardenData.filter(w => w.status === 'Active').length}
            </div>
            <p className="text-xs text-muted-foreground text-green-600">
              {Math.round((wardenData.filter(w => w.status === 'Active').length / wardenData.length) * 100)}% active rate
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Complaints/Month</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">35</div>
            <p className="text-xs text-muted-foreground">Per warden</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outpasses/Month</CardTitle>
            <RotateCcw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">95</div>
            <p className="text-xs text-muted-foreground">Per warden</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Warden Directory</CardTitle>
          <CardDescription>View and manage all warden accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search wardens by name, email, or hostel..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Assigned Hostel</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredWardens.map((warden) => (
                <TableRow key={warden.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{warden.name}</div>
                      <div className="text-sm text-muted-foreground">{warden.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{warden.phone}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {warden.assignedHostel}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={warden.status === 'Active' ? 'default' : 'secondary'}
                      className={warden.status === 'Active' ? 'bg-green-500' : 'bg-gray-500'}
                    >
                      {warden.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{warden.lastLogin}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>Complaints: {warden.complaintsHandled}</div>
                      <div>Outpasses: {warden.outpassesApproved}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            title="View Details"
                            onClick={() => setSelectedWarden(warden)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px]">
                          <DialogHeader>
                            <DialogTitle>Warden Details</DialogTitle>
                            <DialogDescription>
                              View warden information and performance
                            </DialogDescription>
                          </DialogHeader>
                          {selectedWarden && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium">Name</label>
                                  <p className="text-sm">{selectedWarden.name}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Email</label>
                                  <p className="text-sm">{selectedWarden.email}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Phone</label>
                                  <p className="text-sm">{selectedWarden.phone}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Assigned Hostel</label>
                                  <p className="text-sm">{selectedWarden.assignedHostel}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Status</label>
                                  <Badge 
                                    variant={selectedWarden.status === 'Active' ? 'default' : 'secondary'}
                                    className={selectedWarden.status === 'Active' ? 'bg-green-500' : 'bg-gray-500'}
                                  >
                                    {selectedWarden.status}
                                  </Badge>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Last Login</label>
                                  <p className="text-sm">{selectedWarden.lastLogin}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Complaints Handled</label>
                                  <p className="text-sm">{selectedWarden.complaintsHandled}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Outpasses Approved</label>
                                  <p className="text-sm">{selectedWarden.outpassesApproved}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="Edit"
                        onClick={() => openEditDialog(warden)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" title="Reset Password">
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-red-600" 
                        title="Remove"
                        onClick={() => openDeleteDialog(warden)}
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

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Warden</DialogTitle>
            <DialogDescription>
              Update warden information and settings.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Full Name*</Label>
              <Input 
                id="edit-name" 
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-email">Email*</Label>
              <Input 
                id="edit-email" 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-phone">Phone Number</Label>
              <Input 
                id="edit-phone" 
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-hostel">Assigned Hostel*</Label>
              <Select value={formData.assignedHostel} onValueChange={(value) => setFormData(prev => ({ ...prev, assignedHostel: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Block A - Boys">Block A - Boys</SelectItem>
                  <SelectItem value="Block B - Girls">Block B - Girls</SelectItem>
                  <SelectItem value="Block C - Boys">Block C - Boys</SelectItem>
                  <SelectItem value="Block D - Girls">Block D - Girls</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value as 'Active' | 'Inactive' }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditWarden}>Update Warden</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove {wardenToDelete?.name} from the system. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteWarden} className="bg-red-600 hover:bg-red-700">
              Remove Warden
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
