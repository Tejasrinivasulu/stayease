
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { UtensilsCrossed, Search, Calendar, Users, DollarSign, CheckCircle, XCircle } from 'lucide-react';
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
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

const initialMessBookingsData = [
  {
    id: 1,
    name: 'John Smith',
    room: '301A',
    rollNumber: 'CSE2021001',
    plan: 'Full Board',
    amount: 8500,
    status: 'Active',
    startDate: '2024-01-01',
    endDate: '2024-01-31'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    room: '302B',
    rollNumber: 'CSE2021002',
    plan: 'Lunch Only',
    amount: 3500,
    status: 'Pending',
    startDate: '2024-01-01',
    endDate: '2024-01-31'
  },
  {
    id: 3,
    name: 'Mike Davis',
    room: '303A',
    rollNumber: 'CSE2021003',
    plan: 'Breakfast + Dinner',
    amount: 6000,
    status: 'Active',
    startDate: '2024-01-01',
    endDate: '2024-01-31'
  },
  {
    id: 4,
    name: 'Emma Wilson',
    room: '304B',
    rollNumber: 'CSE2021004',
    plan: 'Full Board',
    amount: 8500,
    status: 'Pending',
    startDate: '2024-01-01',
    endDate: '2024-01-31'
  }
];

export const MessBookings = () => {
  const { toast } = useToast();
  const [messBookingsData, setMessBookingsData] = useState(initialMessBookingsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredBookings = messBookingsData.filter(booking => {
    const matchesSearch = booking.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.rollNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || booking.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalRevenue = messBookingsData.reduce((sum, booking) => sum + booking.amount, 0);
  const activeBookings = messBookingsData.filter(b => b.status === 'Active').length;
  const pendingBookings = messBookingsData.filter(b => b.status === 'Pending').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-500';
      case 'Pending': return 'bg-yellow-500';
      case 'Cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const handleApproveBooking = (id: number) => {
    setMessBookingsData(prevData =>
      prevData.map(booking => {
        if (booking.id === id) {
          return { ...booking, status: 'Active' };
        }
        return booking;
      })
    );

    toast({
      title: "Booking Approved",
      description: "Mess booking has been approved successfully.",
    });

    setIsDialogOpen(false);
  };

  const handleRejectBooking = (id: number) => {
    setMessBookingsData(prevData =>
      prevData.map(booking => {
        if (booking.id === id) {
          return { ...booking, status: 'Cancelled' };
        }
        return booking;
      })
    );

    toast({
      title: "Booking Rejected",
      description: "Mess booking has been rejected.",
      variant: "destructive"
    });

    setIsDialogOpen(false);
  };

  const openBookingDetails = (booking: any) => {
    setSelectedBooking(booking);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Mess Bookings</h1>
        <p className="text-muted-foreground">View and manage student mess subscriptions</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <UtensilsCrossed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{messBookingsData.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Bookings</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeBookings}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <XCircle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingBookings}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">₹{totalRevenue.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* Mess Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UtensilsCrossed className="h-5 w-5" />
            Mess Subscriptions
          </CardTitle>
          <CardDescription>Monitor student mess bookings and preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 flex-1">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Mess Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{booking.name}</div>
                      <div className="text-sm text-muted-foreground">{booking.rollNumber}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{booking.room}</Badge>
                  </TableCell>
                  <TableCell>{booking.plan}</TableCell>
                  <TableCell>₹{booking.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(booking.status)}>
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{booking.startDate}</div>
                      <div className="text-muted-foreground">to {booking.endDate}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => openBookingDetails(booking)}
                      >
                        View Details
                      </Button>
                      {booking.status === 'Pending' && (
                        <>
                          <Button 
                            size="sm" 
                            variant="default"
                            onClick={() => handleApproveBooking(booking.id)}
                          >
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => handleRejectBooking(booking.id)}
                          >
                            Reject
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Booking Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Mess Booking Details</DialogTitle>
            <DialogDescription>
              Review and manage mess booking
            </DialogDescription>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Student Name</label>
                  <p className="text-sm">{selectedBooking.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Roll Number</label>
                  <p className="text-sm">{selectedBooking.rollNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Room</label>
                  <p className="text-sm">{selectedBooking.room}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <Badge className={getStatusColor(selectedBooking.status)}>
                    {selectedBooking.status}
                  </Badge>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Mess Plan</label>
                <p className="text-sm">{selectedBooking.plan}</p>
              </div>
              <div>
                <label className="text-sm font-medium">Amount</label>
                <p className="text-sm font-bold">₹{selectedBooking.amount.toLocaleString()}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Start Date</label>
                  <p className="text-sm">{selectedBooking.startDate}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">End Date</label>
                  <p className="text-sm">{selectedBooking.endDate}</p>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Close</Button>
                {selectedBooking.status === 'Pending' && (
                  <>
                    <Button 
                      variant="destructive"
                      onClick={() => handleRejectBooking(selectedBooking.id)}
                    >
                      Reject
                    </Button>
                    <Button 
                      onClick={() => handleApproveBooking(selectedBooking.id)}
                    >
                      Approve
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
