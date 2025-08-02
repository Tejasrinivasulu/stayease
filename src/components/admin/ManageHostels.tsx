import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Building2, Plus, Search, Edit, Trash2, Eye, Users, Bed, Wrench, Download, FileText } from 'lucide-react';
import { exportToPDF, exportToExcel, exportHostelsData } from '@/utils/exportUtils';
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

interface Hostel {
  id: number;
  name: string;
  type: string;
  capacity: number;
  occupied: number;
  floors: number;
  warden: string;
  status: 'Active' | 'Under Maintenance' | 'Inactive';
  facilities: string[];
  address: string;
}

const initialHostelsData: Hostel[] = [
  {
    id: 1,
    name: 'Block A - Boys',
    type: 'Boys',
    capacity: 200,
    occupied: 185,
    floors: 4,
    warden: 'John Doe',
    status: 'Active',
    facilities: ['Wi-Fi', 'Mess', 'Laundry', 'Recreation Room'],
    address: '123 University Campus, Block A'
  },
  {
    id: 2,
    name: 'Block B - Girls',
    type: 'Girls',
    capacity: 150,
    occupied: 140,
    floors: 3,
    warden: 'Jane Smith',
    status: 'Active',
    facilities: ['Wi-Fi', 'Mess', 'Laundry'],
    address: '456 University Campus, Block B'
  },
  {
    id: 3,
    name: 'Block C - Boys',
    type: 'Boys',
    capacity: 180,
    occupied: 150,
    floors: 4,
    warden: 'Mike Johnson',
    status: 'Under Maintenance',
    facilities: ['Wi-Fi', 'Mess'],
    address: '789 University Campus, Block C'
  }
];

export const ManageHostels = () => {
  const [hostelsData, setHostelsData] = useState<Hostel[]>(initialHostelsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedHostel, setSelectedHostel] = useState<Hostel | null>(null);
  const [hostelToDelete, setHostelToDelete] = useState<Hostel | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    type: 'Boys',
    capacity: 100,
    occupied: 0,
    floors: 1,
    warden: '',
    status: 'Active',
    facilities: [],
    address: ''
  });

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'Boys',
      capacity: 100,
      occupied: 0,
      floors: 1,
      warden: '',
      status: 'Active',
      facilities: [],
      address: ''
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNumberInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseInt(value, 10) || 0,
    }));
  };

  const handleAddHostel = () => {
    if (!formData.name || !formData.type || !formData.warden) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const newHostel: Hostel = {
      ...formData,
      id: Math.max(...hostelsData.map(h => h.id)) + 1,
      capacity: parseInt(formData.capacity.toString(), 10),
      occupied: parseInt(formData.occupied.toString(), 10),
      floors: parseInt(formData.floors.toString(), 10),
      facilities: [],
    } as Hostel;

    setHostelsData(prev => [...prev, newHostel]);
    setIsAddDialogOpen(false);
    resetForm();
    toast({
      title: "Hostel Added",
      description: `${formData.name} has been added successfully.`,
    });
  };

  const handleEditHostel = () => {
    if (!selectedHostel) return;

    const updatedHostel: Hostel = {
      ...selectedHostel,
      ...formData,
      capacity: parseInt(formData.capacity.toString(), 10),
      occupied: parseInt(formData.occupied.toString(), 10),
      floors: parseInt(formData.floors.toString(), 10),
      facilities: [],
    } as Hostel;

    setHostelsData(prev =>
      prev.map(hostel =>
        hostel.id === selectedHostel.id ? updatedHostel : hostel
      )
    );

    setIsEditDialogOpen(false);
    setSelectedHostel(null);
    resetForm();
    toast({
      title: "Hostel Updated",
      description: `${formData.name} has been updated successfully.`,
    });
  };

  const handleDeleteHostel = () => {
    if (!hostelToDelete) return;

    setHostelsData(prev => prev.filter(hostel => hostel.id !== hostelToDelete.id));
    setIsDeleteDialogOpen(false);
    setHostelToDelete(null);
    toast({
      title: "Hostel Removed",
      description: `${hostelToDelete.name} has been removed successfully.`,
    });
  };

  const openEditDialog = (hostel: Hostel) => {
    setSelectedHostel(hostel);
    setFormData({
      name: hostel.name,
      type: hostel.type,
      capacity: hostel.capacity,
      occupied: hostel.occupied,
      floors: hostel.floors,
      warden: hostel.warden,
      status: hostel.status,
      facilities: hostel.facilities,
      address: hostel.address
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (hostel: Hostel) => {
    setHostelToDelete(hostel);
    setIsDeleteDialogOpen(true);
  };

  const filteredHostels = hostelsData.filter(hostel =>
    hostel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hostel.warden.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hostel.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportHostelsPDF = () => {
    const { data, headers, title } = exportHostelsData();
    exportToPDF(data, headers, 'hostels_report', title);
    toast({
      title: "PDF Export Complete",
      description: "Hostels report has been exported to PDF successfully.",
    });
  };

  const exportHostelsExcel = () => {
    const { data, headers, title } = exportHostelsData();
    exportToExcel(data, headers, 'hostels_report', 'Hostels');
    toast({
      title: "Excel Export Complete",
      description: "Hostels report has been exported to Excel successfully.",
    });
  };

  const handleStatusChange = (value: string) => {
    setFormData(prev => ({ 
      ...prev, 
      status: value as 'Active' | 'Under Maintenance' | 'Inactive'
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Manage Hostels</h1>
          <p className="text-muted-foreground">Add, edit, and manage hostel buildings</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={exportHostelsPDF} variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button onClick={exportHostelsExcel} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { resetForm(); setIsAddDialogOpen(true); }}>
                <Plus className="h-4 w-4 mr-2" />
                Add New Hostel
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add New Hostel</DialogTitle>
                <DialogDescription>
                  Create a new hostel building and assign its details.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Hostel Name*</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Block A"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="type">Hostel Type*</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Boys">Boys</SelectItem>
                        <SelectItem value="Girls">Girls</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="capacity">Capacity</Label>
                    <Input
                      id="capacity"
                      name="capacity"
                      type="number"
                      placeholder="100"
                      value={formData.capacity}
                      onChange={handleNumberInputChange}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="occupied">Occupied</Label>
                    <Input
                      id="occupied"
                      name="occupied"
                      type="number"
                      placeholder="50"
                      value={formData.occupied}
                      onChange={handleNumberInputChange}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="floors">Floors</Label>
                    <Input
                      id="floors"
                      name="floors"
                      type="number"
                      placeholder="4"
                      value={formData.floors}
                      onChange={handleNumberInputChange}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="warden">Warden*</Label>
                    <Input
                      id="warden"
                      name="warden"
                      placeholder="John Doe"
                      value={formData.warden}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    name="address"
                    placeholder="123 University Campus"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddHostel}>Create Hostel</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hostels</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{hostelsData.length}</div>
            <p className="text-xs text-muted-foreground">3 added this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Occupancy</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(hostelsData.reduce((acc, hostel) => acc + (hostel.occupied / hostel.capacity), 0) / hostelsData.length * 100)}%
            </div>
            <p className="text-xs text-muted-foreground text-green-600">
              Across all hostels
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Under Maintenance</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {hostelsData.filter(h => h.status === 'Under Maintenance').length}
            </div>
            <p className="text-xs text-muted-foreground">Buildings being renovated</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {hostelsData.reduce((acc, hostel) => acc + hostel.capacity, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Total capacity</p>
          </CardContent>
        </Card>
      </div>

      {/* Hostels Table */}
      <Card>
        <CardHeader>
          <CardTitle>Hostel Directory</CardTitle>
          <CardDescription>View and manage all hostel buildings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search hostels by name, warden, or address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hostel</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Warden</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHostels.map((hostel) => (
                <TableRow key={hostel.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{hostel.name}</div>
                      <div className="text-sm text-muted-foreground">{hostel.type}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {hostel.type}
                  </TableCell>
                  <TableCell>
                    {hostel.occupied} / {hostel.capacity}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{hostel.warden}</div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={hostel.status === 'Active' ? 'default' : hostel.status === 'Under Maintenance' ? 'secondary' : 'outline'}
                      className={hostel.status === 'Active' ? 'bg-green-500' : hostel.status === 'Under Maintenance' ? 'bg-yellow-500 text-black' : 'bg-gray-500'}
                    >
                      {hostel.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{hostel.address}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            title="View Details"
                            onClick={() => setSelectedHostel(hostel)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px]">
                          <DialogHeader>
                            <DialogTitle>Hostel Details</DialogTitle>
                            <DialogDescription>
                              View hostel information and settings
                            </DialogDescription>
                          </DialogHeader>
                          {selectedHostel && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium">Name</label>
                                  <p className="text-sm">{selectedHostel.name}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Type</label>
                                  <p className="text-sm">{selectedHostel.type}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Capacity</label>
                                  <p className="text-sm">{selectedHostel.capacity}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Occupied</label>
                                  <p className="text-sm">{selectedHostel.occupied}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Floors</label>
                                  <p className="text-sm">{selectedHostel.floors}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Warden</label>
                                  <p className="text-sm">{selectedHostel.warden}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Status</label>
                                  <Badge
                                    variant={selectedHostel.status === 'Active' ? 'default' : selectedHostel.status === 'Under Maintenance' ? 'secondary' : 'outline'}
                                    className={selectedHostel.status === 'Active' ? 'bg-green-500' : selectedHostel.status === 'Under Maintenance' ? 'bg-yellow-500 text-black' : 'bg-gray-500'}
                                  >
                                    {selectedHostel.status}
                                  </Badge>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Address</label>
                                  <p className="text-sm">{selectedHostel.address}</p>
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
                        onClick={() => openEditDialog(hostel)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-600"
                        title="Delete"
                        onClick={() => openDeleteDialog(hostel)}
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
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Hostel</DialogTitle>
            <DialogDescription>
              Update hostel information and settings.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-name">Hostel Name*</Label>
                <Input
                  id="edit-name"
                  name="name"
                  placeholder="Block A"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-type">Hostel Type*</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder={formData.type} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Boys">Boys</SelectItem>
                    <SelectItem value="Girls">Girls</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-capacity">Capacity</Label>
                <Input
                  id="edit-capacity"
                  name="capacity"
                  type="number"
                  placeholder="100"
                  value={formData.capacity}
                  onChange={handleNumberInputChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-occupied">Occupied</Label>
                <Input
                  id="edit-occupied"
                  name="occupied"
                  type="number"
                  placeholder="50"
                  value={formData.occupied}
                  onChange={handleNumberInputChange}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-floors">Floors</Label>
                <Input
                  id="edit-floors"
                  name="floors"
                  type="number"
                  placeholder="4"
                  value={formData.floors}
                  onChange={handleNumberInputChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-warden">Warden*</Label>
                <Input
                  id="edit-warden"
                  name="warden"
                  placeholder="John Doe"
                  value={formData.warden}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-address">Address</Label>
              <Input
                id="edit-address"
                name="address"
                placeholder="123 University Campus"
                value={formData.address}
                onChange={handleInputChange}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select value={formData.status} onValueChange={handleStatusChange}>
                <SelectTrigger>
                  <SelectValue placeholder={formData.status} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditHostel}>Update Hostel</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete {hostelToDelete?.name} from the system. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteHostel} className="bg-red-600 hover:bg-red-700">
              Delete Hostel
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
