
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DoorOpen, Search, Clock, CheckCircle, XCircle, Calendar } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const initialOutpassData = [
  {
    id: 1,
    student: 'John Smith',
    room: '301A',
    rollNumber: 'CSE2021001',
    reason: 'Family visit',
    startDate: '2024-01-20',
    endDate: '2024-01-22',
    startTime: '06:00 PM',
    endTime: '10:00 PM',
    destination: 'Home - Mumbai',
    contactNumber: '+91 9876543210',
    status: 'Pending',
    requestedAt: '2024-01-15 02:30 PM',
    comments: ''
  },
  {
    id: 2,
    student: 'Sarah Johnson',
    room: '302B',
    rollNumber: 'CSE2021002',
    reason: 'Medical appointment',
    startDate: '2024-01-18',
    endDate: '2024-01-18',
    startTime: '09:00 AM',
    endTime: '02:00 PM',
    destination: 'City Hospital',
    contactNumber: '+91 9876543211',
    status: 'Approved',
    requestedAt: '2024-01-14 11:20 AM',
    comments: 'Approved for medical emergency'
  },
  {
    id: 3,
    student: 'Mike Davis',
    room: '303A',
    rollNumber: 'CSE2021003',
    reason: 'Job interview',
    startDate: '2024-01-16',
    endDate: '2024-01-16',
    startTime: '10:00 AM',
    endTime: '04:00 PM',
    destination: 'Tech Company Office',
    contactNumber: '+91 9876543212',
    status: 'Rejected',
    requestedAt: '2024-01-13 05:15 PM',
    comments: 'Insufficient notice period'
  }
];

export const OutpassApproval = () => {
  const { toast } = useToast();
  const [outpassData, setOutpassData] = useState(initialOutpassData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOutpass, setSelectedOutpass] = useState<any>(null);
  const [comments, setComments] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredOutpasses = outpassData.filter(outpass =>
    outpass.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
    outpass.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    outpass.room.toLowerCase().includes(searchTerm.toLowerCase()) ||
    outpass.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-500';
      case 'Approved': return 'bg-green-500';
      case 'Rejected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const handleApprove = (id: number, dialogComments?: string) => {
    setOutpassData(prevData =>
      prevData.map(outpass => {
        if (outpass.id === id) {
          return {
            ...outpass,
            status: 'Approved',
            comments: dialogComments || 'Outpass approved by warden'
          };
        }
        return outpass;
      })
    );

    toast({
      title: "Outpass Approved",
      description: "The outpass request has been approved successfully.",
    });

    if (isDialogOpen) {
      setIsDialogOpen(false);
      setComments('');
    }
  };

  const handleReject = (id: number, dialogComments?: string) => {
    setOutpassData(prevData =>
      prevData.map(outpass => {
        if (outpass.id === id) {
          return {
            ...outpass,
            status: 'Rejected',
            comments: dialogComments || 'Outpass rejected by warden'
          };
        }
        return outpass;
      })
    );

    toast({
      title: "Outpass Rejected",
      description: "The outpass request has been rejected.",
      variant: "destructive"
    });

    if (isDialogOpen) {
      setIsDialogOpen(false);
      setComments('');
    }
  };

  const openDialog = (outpass: any) => {
    setSelectedOutpass(outpass);
    setComments(outpass.comments || '');
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Outpass Approval</h1>
        <p className="text-muted-foreground">Review and approve student outpass requests</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <DoorOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{outpassData.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {outpassData.filter(o => o.status === 'Pending').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {outpassData.filter(o => o.status === 'Approved').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {outpassData.filter(o => o.status === 'Rejected').length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Outpass Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DoorOpen className="h-5 w-5" />
            Outpass Requests
          </CardTitle>
          <CardDescription>Review and approve student outpass applications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 flex-1">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search outpass requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Requested</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOutpasses.map((outpass) => (
                <TableRow key={outpass.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{outpass.student}</div>
                      <div className="text-sm text-muted-foreground">
                        {outpass.rollNumber} • Room {outpass.room}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{outpass.reason}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{outpass.startDate} - {outpass.endDate}</div>
                      <div className="text-muted-foreground">
                        {outpass.startTime} to {outpass.endTime}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{outpass.destination}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(outpass.status)}>
                      {outpass.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{outpass.requestedAt}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openDialog(outpass)}
                      >
                        View
                      </Button>
                      {outpass.status === 'Pending' && (
                        <>
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="text-red-600 border-red-600 hover:bg-red-50"
                            onClick={() => handleReject(outpass.id)}
                          >
                            Reject
                          </Button>
                          <Button 
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleApprove(outpass.id)}
                          >
                            Approve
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

      {/* Outpass Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Outpass Request Details</DialogTitle>
            <DialogDescription>
              Review outpass request and take action
            </DialogDescription>
          </DialogHeader>
          {selectedOutpass && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Student</label>
                  <p className="text-sm">{selectedOutpass.student}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Roll Number</label>
                  <p className="text-sm">{selectedOutpass.rollNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Room</label>
                  <p className="text-sm">{selectedOutpass.room}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Contact</label>
                  <p className="text-sm">{selectedOutpass.contactNumber}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Reason</label>
                <p className="text-sm">{selectedOutpass.reason}</p>
              </div>
              <div>
                <label className="text-sm font-medium">Destination</label>
                <p className="text-sm">{selectedOutpass.destination}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Start Date & Time</label>
                  <p className="text-sm">{selectedOutpass.startDate} at {selectedOutpass.startTime}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">End Date & Time</label>
                  <p className="text-sm">{selectedOutpass.endDate} at {selectedOutpass.endTime}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Comments</label>
                <Textarea 
                  placeholder="Add comments for approval/rejection..."
                  className="mt-1"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                {selectedOutpass.status === 'Pending' && (
                  <>
                    <Button 
                      variant="outline" 
                      className="text-red-600 border-red-600 hover:bg-red-50"
                      onClick={() => handleReject(selectedOutpass.id, comments)}
                    >
                      Reject
                    </Button>
                    <Button 
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => handleApprove(selectedOutpass.id, comments)}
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
