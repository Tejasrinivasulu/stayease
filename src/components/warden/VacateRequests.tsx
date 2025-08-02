
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { UserMinus, Search, Calendar, CheckCircle, XCircle, Clock, MessageSquare } from 'lucide-react';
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
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const initialVacateRequestsData = [
  {
    id: 1,
    name: 'John Smith',
    room: '301A',
    rollNumber: 'CSE2021001',
    requestDate: '2024-01-15',
    vacateDate: '2024-02-01',
    reason: 'Transfer to another college',
    status: 'Pending',
    duesCleared: false,
    phone: '+91 9876543210',
    email: 'john.smith@college.edu',
    comments: ''
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    room: '302B',
    rollNumber: 'CSE2021002',
    requestDate: '2024-01-10',
    vacateDate: '2024-01-25',
    reason: 'Graduation completed',
    status: 'Approved',
    duesCleared: true,
    phone: '+91 9876543211',
    email: 'sarah.johnson@college.edu',
    comments: 'All formalities completed'
  },
  {
    id: 3,
    name: 'Mike Davis',
    room: '303A',
    rollNumber: 'CSE2021003',
    requestDate: '2024-01-12',
    vacateDate: '2024-01-30',
    reason: 'Family emergency',
    status: 'Rejected',
    duesCleared: false,
    phone: '+91 9876543212',
    email: 'mike.davis@college.edu',
    comments: 'Outstanding dues need to be cleared first'
  }
];

export const VacateRequests = () => {
  const { toast } = useToast();
  const [vacateRequestsData, setVacateRequestsData] = useState(initialVacateRequestsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [actionComment, setActionComment] = useState('');

  const filteredRequests = vacateRequestsData.filter(request => {
    const matchesSearch = request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.room.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingRequests = vacateRequestsData.filter(r => r.status === 'Pending').length;
  const approvedRequests = vacateRequestsData.filter(r => r.status === 'Approved').length;
  const rejectedRequests = vacateRequestsData.filter(r => r.status === 'Rejected').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-500';
      case 'Approved': return 'bg-green-500';
      case 'Rejected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending': return Clock;
      case 'Approved': return CheckCircle;
      case 'Rejected': return XCircle;
      default: return Clock;
    }
  };

  const handleApproveRequest = (id: number) => {
    setVacateRequestsData(prevData =>
      prevData.map(request => {
        if (request.id === id) {
          return { 
            ...request, 
            status: 'Approved',
            comments: actionComment || 'Request approved'
          };
        }
        return request;
      })
    );

    toast({
      title: "Request Approved",
      description: "Vacate request has been approved successfully.",
    });

    setActionComment('');
    setIsDialogOpen(false);
  };

  const handleRejectRequest = (id: number) => {
    if (!actionComment.trim()) {
      toast({
        title: "Comment Required",
        description: "Please provide a reason for rejecting the request.",
        variant: "destructive"
      });
      return;
    }

    setVacateRequestsData(prevData =>
      prevData.map(request => {
        if (request.id === id) {
          return { 
            ...request, 
            status: 'Rejected',
            comments: actionComment
          };
        }
        return request;
      })
    );

    toast({
      title: "Request Rejected",
      description: "Vacate request has been rejected.",
      variant: "destructive"
    });

    setActionComment('');
    setIsDialogOpen(false);
  };

  const handleMarkDuesCleared = (id: number) => {
    setVacateRequestsData(prevData =>
      prevData.map(request => {
        if (request.id === id) {
          return { ...request, duesCleared: true };
        }
        return request;
      })
    );

    toast({
      title: "Dues Updated",
      description: "Student dues have been marked as cleared.",
    });
  };

  const openRequestDetails = (request: any) => {
    setSelectedRequest(request);
    setActionComment(request.comments || '');
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Vacate Requests</h1>
        <p className="text-muted-foreground">Handle student room vacation requests</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <UserMinus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vacateRequestsData.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingRequests}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{approvedRequests}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{rejectedRequests}</div>
          </CardContent>
        </Card>
      </div>

      {/* Vacate Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserMinus className="h-5 w-5" />
            Vacate Requests Management
          </CardTitle>
          <CardDescription>Review and process room vacation requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 flex-1">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search requests..."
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
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Request Date</TableHead>
                <TableHead>Vacate Date</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Dues Status</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((request) => {
                const StatusIcon = getStatusIcon(request.status);
                return (
                  <TableRow key={request.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{request.name}</div>
                        <div className="text-sm text-muted-foreground">{request.rollNumber}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{request.room}</Badge>
                    </TableCell>
                    <TableCell>{request.requestDate}</TableCell>
                    <TableCell>{request.vacateDate}</TableCell>
                    <TableCell>
                      <div className="max-w-32 truncate" title={request.reason}>
                        {request.reason}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant={request.duesCleared ? "default" : "destructive"}>
                          {request.duesCleared ? 'Cleared' : 'Pending'}
                        </Badge>
                        {!request.duesCleared && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleMarkDuesCleared(request.id)}
                          >
                            Mark Cleared
                          </Button>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(request.status)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {request.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => openRequestDetails(request)}
                        >
                          View Details
                        </Button>
                        {request.status === 'Pending' && (
                          <>
                            <Button 
                              size="sm" 
                              onClick={() => {
                                setSelectedRequest(request);
                                setActionComment('');
                                handleApproveRequest(request.id);
                              }}
                            >
                              Approve
                            </Button>
                            <Button 
                              size="sm" 
                              variant="destructive"
                              onClick={() => {
                                setSelectedRequest(request);
                                setActionComment('');
                                setIsDialogOpen(true);
                              }}
                            >
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Request Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Vacate Request Details</DialogTitle>
            <DialogDescription>
              Complete information about the room vacation request.
            </DialogDescription>
          </DialogHeader>
          {selectedRequest && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Student Name</label>
                  <p>{selectedRequest.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Roll Number</label>
                  <p>{selectedRequest.rollNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Room Number</label>
                  <p>{selectedRequest.room}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Phone</label>
                  <p>{selectedRequest.phone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <p>{selectedRequest.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Request Date</label>
                  <p>{selectedRequest.requestDate}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Intended Vacate Date</label>
                  <p>{selectedRequest.vacateDate}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Dues Status</label>
                  <Badge variant={selectedRequest.duesCleared ? "default" : "destructive"}>
                    {selectedRequest.duesCleared ? 'Cleared' : 'Pending'}
                  </Badge>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Reason for Vacation</label>
                <p className="mt-1 p-3 bg-muted rounded-md">{selectedRequest.reason}</p>
              </div>
              
              {selectedRequest.status === 'Pending' && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="actionComment">Comments</Label>
                    <Textarea
                      id="actionComment"
                      value={actionComment}
                      onChange={(e) => setActionComment(e.target.value)}
                      placeholder="Add comments for your decision..."
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-4 pt-4">
                    <Button 
                      className="flex-1"
                      onClick={() => handleApproveRequest(selectedRequest.id)}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve Request
                    </Button>
                    <Button 
                      variant="destructive" 
                      className="flex-1"
                      onClick={() => handleRejectRequest(selectedRequest.id)}
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject Request
                    </Button>
                  </div>
                </div>
              )}

              {selectedRequest.comments && (
                <div>
                  <label className="text-sm font-medium">Warden Comments</label>
                  <p className="mt-1 p-3 bg-muted rounded-md">{selectedRequest.comments}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
