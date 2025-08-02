
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Building, Search, Users, Bed, Home, UserPlus, Edit, Trash2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const initialRoomData = [
  {
    id: 1,
    roomNumber: '301A',
    block: 'A Block',
    type: 'Single',
    capacity: 1,
    occupied: 1,
    student: 'John Smith (CSE2021001)',
    status: 'Occupied',
    rent: 8000
  },
  {
    id: 2,
    roomNumber: '302A',
    block: 'A Block',
    type: 'Double',
    capacity: 2,
    occupied: 1,
    student: 'Sarah Johnson (CSE2021002)',
    status: 'Partially Occupied',
    rent: 6000
  },
  {
    id: 3,
    roomNumber: '303A',
    block: 'A Block',
    type: 'Single',
    capacity: 1,
    occupied: 0,
    student: null,
    status: 'Vacant',
    rent: 8000
  },
  {
    id: 4,
    roomNumber: '301B',
    block: 'B Block',
    type: 'Triple',
    capacity: 3,
    occupied: 3,
    student: 'Multiple Students',
    status: 'Occupied',
    rent: 5000
  }
];

export const RoomAllocations = () => {
  const { toast } = useToast();
  const [roomData, setRoomData] = useState(initialRoomData);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [blockFilter, setBlockFilter] = useState('all');
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [assignmentForm, setAssignmentForm] = useState({
    studentName: '',
    rollNumber: '',
    phone: '',
    email: ''
  });

  const filteredRooms = roomData.filter(room => {
    const matchesSearch = room.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (room.student && room.student.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || room.status.toLowerCase().replace(' ', '-') === statusFilter;
    const matchesBlock = blockFilter === 'all' || room.block === blockFilter;
    return matchesSearch && matchesStatus && matchesBlock;
  });

  const totalRooms = roomData.length;
  const occupiedRooms = roomData.filter(r => r.status === 'Occupied').length;
  const vacantRooms = roomData.filter(r => r.status === 'Vacant').length;
  const totalCapacity = roomData.reduce((sum, room) => sum + room.capacity, 0);
  const totalOccupied = roomData.reduce((sum, room) => sum + room.occupied, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Occupied': return 'bg-green-500';
      case 'Partially Occupied': return 'bg-yellow-500';
      case 'Vacant': return 'bg-red-500';
      case 'Maintenance': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const handleAssignStudent = (room: any) => {
    setSelectedRoom(room);
    setAssignmentForm({ studentName: '', rollNumber: '', phone: '', email: '' });
    setIsAssignDialogOpen(true);
  };

  const handleAssignmentSubmit = () => {
    if (!assignmentForm.studentName || !assignmentForm.rollNumber) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    setRoomData(prevData =>
      prevData.map(room => {
        if (room.id === selectedRoom.id) {
          const newOccupied = room.occupied + 1;
          return {
            ...room,
            occupied: newOccupied,
            student: room.student ? `${room.student}, ${assignmentForm.studentName} (${assignmentForm.rollNumber})` : `${assignmentForm.studentName} (${assignmentForm.rollNumber})`,
            status: newOccupied >= room.capacity ? 'Occupied' : 'Partially Occupied'
          };
        }
        return room;
      })
    );

    toast({
      title: "Student Assigned",
      description: `${assignmentForm.studentName} has been assigned to room ${selectedRoom.roomNumber}.`,
    });

    setIsAssignDialogOpen(false);
    setAssignmentForm({ studentName: '', rollNumber: '', phone: '', email: '' });
  };

  const handleVacateRoom = (roomId: number) => {
    setRoomData(prevData =>
      prevData.map(room => {
        if (room.id === roomId) {
          return {
            ...room,
            occupied: 0,
            student: null,
            status: 'Vacant'
          };
        }
        return room;
      })
    );

    toast({
      title: "Room Vacated",
      description: "The room has been successfully vacated.",
    });
  };

  const handleRoomMaintenance = (roomId: number) => {
    setRoomData(prevData =>
      prevData.map(room => {
        if (room.id === roomId) {
          return { ...room, status: 'Maintenance' };
        }
        return room;
      })
    );

    toast({
      title: "Room Status Updated",
      description: "Room has been marked for maintenance.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Room Allocations</h1>
        <p className="text-muted-foreground">Manage hostel room assignments and occupancy</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
            <Home className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRooms}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Occupied Rooms</CardTitle>
            <Building className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{occupiedRooms}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vacant Rooms</CardTitle>
            <Bed className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{vacantRooms}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {Math.round((totalOccupied / totalCapacity) * 100)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Room Management Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" />
            Room Management
          </CardTitle>
          <CardDescription>View and manage room allocations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 flex-1">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search rooms or students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
            <Select value={blockFilter} onValueChange={setBlockFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by block" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Blocks</SelectItem>
                <SelectItem value="A Block">A Block</SelectItem>
                <SelectItem value="B Block">B Block</SelectItem>
                <SelectItem value="C Block">C Block</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="occupied">Occupied</SelectItem>
                <SelectItem value="partially-occupied">Partially Occupied</SelectItem>
                <SelectItem value="vacant">Vacant</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Room</TableHead>
                <TableHead>Block</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Occupancy</TableHead>
                <TableHead>Current Student(s)</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Rent</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRooms.map((room) => (
                <TableRow key={room.id}>
                  <TableCell>
                    <div className="font-medium">{room.roomNumber}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{room.block}</Badge>
                  </TableCell>
                  <TableCell>{room.type}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{room.occupied}/{room.capacity}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm max-w-48 truncate">
                      {room.student || 'No students assigned'}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(room.status)}>
                      {room.status}
                    </Badge>
                  </TableCell>
                  <TableCell>₹{room.rent.toLocaleString()}/month</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {(room.status === 'Vacant' || room.occupied < room.capacity) && (
                        <Button 
                          size="sm" 
                          onClick={() => handleAssignStudent(room)}
                        >
                          <UserPlus className="h-3 w-3 mr-1" />
                          Assign
                        </Button>
                      )}
                      {room.status !== 'Vacant' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleVacateRoom(room.id)}
                        >
                          Vacate
                        </Button>
                      )}
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => handleRoomMaintenance(room.id)}
                      >
                        Maintenance
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Assignment Dialog */}
      <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Student to Room {selectedRoom?.roomNumber}</DialogTitle>
            <DialogDescription>
              Enter student details to assign them to this room.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="studentName">Student Name *</Label>
              <Input
                id="studentName"
                value={assignmentForm.studentName}
                onChange={(e) => setAssignmentForm({...assignmentForm, studentName: e.target.value})}
                placeholder="Enter student name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rollNumber">Roll Number *</Label>
              <Input
                id="rollNumber"
                value={assignmentForm.rollNumber}
                onChange={(e) => setAssignmentForm({...assignmentForm, rollNumber: e.target.value})}
                placeholder="Enter roll number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={assignmentForm.phone}
                onChange={(e) => setAssignmentForm({...assignmentForm, phone: e.target.value})}
                placeholder="Enter phone number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={assignmentForm.email}
                onChange={(e) => setAssignmentForm({...assignmentForm, email: e.target.value})}
                placeholder="Enter email address"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsAssignDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAssignmentSubmit}>
                Assign Student
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
