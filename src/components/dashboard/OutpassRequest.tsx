
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  Calendar as CalendarIcon, 
  Download, 
  Plus, 
  MapPin, 
  Phone, 
  User, 
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  QrCode,
  FileText,
  Eye,
  Filter,
  Search
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface OutpassRequest {
  id: string;
  studentName: string;
  studentId: string;
  roomNo: string;
  blockName: string;
  fromDate: string;
  fromTime: string;
  toDate: string;
  toTime: string;
  reason: string;
  contactPhone: string;
  visitingAddress: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedDate: string;
  approvedBy?: string;
  rejectionReason?: string;
}

export const OutpassRequest: React.FC = () => {
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [outpassRequests, setOutpassRequests] = useState<OutpassRequest[]>([
    {
      id: 'OUT001',
      studentName: 'John Doe',
      studentId: 'ST001234',
      roomNo: '301B',
      blockName: 'V-Hostel',
      fromDate: '2024-12-15',
      fromTime: '10:00',
      toDate: '2024-12-17',
      toTime: '18:00',
      reason: 'Family function - cousin\'s wedding ceremony. Need to attend the marriage ceremony and related functions.',
      contactPhone: '+91 9876543210',
      visitingAddress: 'Mumbai, Maharashtra - 400001',
      status: 'approved',
      submittedDate: '2024-12-10',
      approvedBy: 'Dr. Smith (Warden)'
    },
    {
      id: 'OUT002',
      studentName: 'John Doe',
      studentId: 'ST001234',
      roomNo: '301B',
      blockName: 'V-Hostel',
      fromDate: '2024-12-20',
      fromTime: '09:00',
      toDate: '2024-12-22',
      toTime: '20:00',
      reason: 'Medical checkup at specialist doctor. Follow-up appointment for ongoing treatment.',
      contactPhone: '+91 9876543212',
      visitingAddress: 'City Hospital, Local Area - 123456',
      status: 'pending',
      submittedDate: '2024-12-12'
    },
    {
      id: 'OUT003',
      studentName: 'John Doe',
      studentId: 'ST001234',
      roomNo: '301B',
      blockName: 'V-Hostel',
      fromDate: '2024-12-08',
      fromTime: '14:00',
      toDate: '2024-12-09',
      toTime: '17:00',
      reason: 'Personal work - bank documentation and paperwork completion.',
      contactPhone: '+91 9876543214',
      visitingAddress: 'Local city center - 654321',
      status: 'rejected',
      submittedDate: '2024-12-05',
      approvedBy: 'Dr. Smith (Warden)',
      rejectionReason: 'Insufficient notice period - minimum 48 hours required for outpass approval'
    }
  ]);

  const [newRequest, setNewRequest] = useState({
    fromDate: undefined as Date | undefined,
    fromTime: '',
    toDate: undefined as Date | undefined,
    toTime: '',
    reason: '',
    contactPhone: '',
    visitingAddress: ''
  });

  const [selectedRequest, setSelectedRequest] = useState<OutpassRequest | null>(null);
  const [showQRDialog, setShowQRDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const handleSubmitRequest = () => {
    if (!newRequest.fromDate || !newRequest.toDate || !newRequest.fromTime || !newRequest.toTime || 
        !newRequest.reason.trim() || !newRequest.contactPhone.trim() || !newRequest.visitingAddress.trim()) {
      toast({
        title: "Incomplete Form",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const requestId = `OUT${String(outpassRequests.length + 1).padStart(3, '0')}`;
    const newOutpassRequest: OutpassRequest = {
      id: requestId,
      studentName: 'John Doe', // Static student data
      studentId: 'ST001234',
      roomNo: '301B',
      blockName: 'V-Hostel',
      fromDate: format(newRequest.fromDate, 'yyyy-MM-dd'),
      fromTime: newRequest.fromTime,
      toDate: format(newRequest.toDate, 'yyyy-MM-dd'),
      toTime: newRequest.toTime,
      reason: newRequest.reason,
      contactPhone: newRequest.contactPhone,
      visitingAddress: newRequest.visitingAddress,
      status: 'pending',
      submittedDate: new Date().toISOString().split('T')[0]
    };

    setOutpassRequests([newOutpassRequest, ...outpassRequests]);

    toast({
      title: "Outpass Request Submitted",
      description: `Your outpass request has been submitted with ID: ${requestId}. You will receive approval updates via email.`,
    });

    // Reset form
    setNewRequest({
      fromDate: undefined,
      fromTime: '',
      toDate: undefined,
      toTime: '',
      reason: '',
      contactPhone: '',
      visitingAddress: ''
    });
    setShowNewRequest(false);
  };

  const handleDownloadPDF = (request: OutpassRequest) => {
    toast({
      title: "Downloading Outpass",
      description: `Approved outpass ${request.id} is being downloaded as PDF.`,
    });
  };

  const handleViewQR = (request: OutpassRequest) => {
    setSelectedRequest(request);
    setShowQRDialog(true);
  };

  const handleViewDetails = (request: OutpassRequest) => {
    setSelectedRequest(request);
    setShowViewDialog(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const filteredRequests = outpassRequests.filter(request => {
    const matchesSearch = request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.reason.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusStats = {
    pending: outpassRequests.filter(r => r.status === 'pending').length,
    approved: outpassRequests.filter(r => r.status === 'approved').length,
    rejected: outpassRequests.filter(r => r.status === 'rejected').length
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Outpass Requests</h1>
          <p className="text-gray-600">Request permission to leave the hostel premises</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="px-3 py-1">
            <FileText className="w-4 h-4 mr-1" />
            {statusStats.pending} Pending
          </Badge>
          <Button onClick={() => setShowNewRequest(!showNewRequest)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            New Request
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-yellow-600 font-medium">Pending</p>
                <p className="text-2xl font-bold text-yellow-700">{statusStats.pending}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-green-600 font-medium">Approved</p>
                <p className="text-2xl font-bold text-green-700">{statusStats.approved}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <XCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-red-600 font-medium">Rejected</p>
                <p className="text-2xl font-bold text-red-700">{statusStats.rejected}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-blue-600 font-medium">Total</p>
                <p className="text-2xl font-bold text-blue-700">{outpassRequests.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* New Outpass Request Form */}
      {showNewRequest && (
        <Card>
          <CardHeader>
            <CardTitle>📝 New Outpass Request</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Student Details Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Student Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Full Name</Label>
                  <p className="text-gray-700 font-medium">John Doe</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Student ID</Label>
                  <p className="text-gray-700 font-medium">ST001234</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Room Number</Label>
                  <p className="text-gray-700 font-medium">301B</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Block Name</Label>
                  <p className="text-gray-700 font-medium">V-Hostel</p>
                </div>
              </div>
            </div>

            {/* Leave Duration Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Leave Duration</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">From Date & Time *</Label>
                  <div className="space-y-2">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !newRequest.fromDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {newRequest.fromDate ? format(newRequest.fromDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={newRequest.fromDate}
                          onSelect={(date) => setNewRequest({...newRequest, fromDate: date})}
                          disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <Input
                      type="time"
                      value={newRequest.fromTime}
                      onChange={(e) => setNewRequest({...newRequest, fromTime: e.target.value})}
                    />
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm font-medium mb-2 block">To Date & Time *</Label>
                  <div className="space-y-2">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !newRequest.toDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {newRequest.toDate ? format(newRequest.toDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={newRequest.toDate}
                          onSelect={(date) => setNewRequest({...newRequest, toDate: date})}
                          disabled={(date) => date < (newRequest.fromDate || new Date())}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <Input
                      type="time"
                      value={newRequest.toTime}
                      onChange={(e) => setNewRequest({...newRequest, toTime: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <Label className="text-sm font-medium mb-2 block">Reason for Leave *</Label>
              <Textarea 
                placeholder="Provide detailed reason for outpass request (e.g., medical appointment, family function, personal work)"
                value={newRequest.reason}
                onChange={(e) => setNewRequest({...newRequest, reason: e.target.value})}
                rows={4}
              />
            </div>

            {/* Contact Info Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Contact Info During Leave</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Phone Number *</Label>
                  <Input
                    placeholder="+91 XXXXXXXXXX"
                    value={newRequest.contactPhone}
                    onChange={(e) => setNewRequest({...newRequest, contactPhone: e.target.value})}
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Visiting Address *</Label>
                  <Input
                    placeholder="Complete address where you'll be staying"
                    value={newRequest.visitingAddress}
                    onChange={(e) => setNewRequest({...newRequest, visitingAddress: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">📋 Important Guidelines:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Submit request at least 48 hours in advance</li>
                <li>• Ensure all contact details are accurate and reachable</li>
                <li>• Return on time as mentioned in the request</li>
                <li>• Keep your approved outpass document while outside</li>
                <li>• Inform security upon departure and return</li>
                <li>• Violation of outpass rules may result in disciplinary action</li>
              </ul>
            </div>
            
            <div className="flex space-x-4">
              <Button onClick={handleSubmitRequest} className="bg-blue-600 hover:bg-blue-700">
                Submit Request
              </Button>
              <Button variant="outline" onClick={() => setShowNewRequest(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search by ID or reason..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Outpass Requests List */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <Card key={request.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-lg">#{request.id}</h3>
                    <Badge className={cn(getStatusColor(request.status))}>
                      {getStatusIcon(request.status)}
                      <span className="ml-1 capitalize">{request.status}</span>
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-600">Duration:</span>
                      <p className="text-gray-800">
                        {new Date(request.fromDate).toLocaleDateString()} {request.fromTime} - {new Date(request.toDate).toLocaleDateString()} {request.toTime}
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Submitted:</span>
                      <p className="text-gray-800">{new Date(request.submittedDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleViewDetails(request)}>
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  {request.status === 'approved' && (
                    <>
                      <Button variant="outline" size="sm" onClick={() => handleViewQR(request)}>
                        <QrCode className="w-4 h-4 mr-1" />
                        QR Code
                      </Button>
                      <Button size="sm" onClick={() => handleDownloadPDF(request)}>
                        <Download className="w-4 h-4 mr-1" />
                        PDF
                      </Button>
                    </>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <div>
                  <span className="text-sm font-medium text-gray-600">Reason:</span>
                  <p className="text-gray-700">{request.reason}</p>
                </div>
                
                {request.rejectionReason && (
                  <div className="bg-red-50 p-3 rounded-lg">
                    <span className="text-sm font-medium text-red-800">Rejection Reason:</span>
                    <p className="text-red-700">{request.rejectionReason}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* View Details Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>📄 Outpass Details - {selectedRequest?.id}</DialogTitle>
          </DialogHeader>
          {selectedRequest && (
            <div className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <Badge className={cn(getStatusColor(selectedRequest.status), "mb-3")}>
                  {getStatusIcon(selectedRequest.status)}
                  <span className="ml-1 capitalize">{selectedRequest.status}</span>
                </Badge>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Student:</span>
                    <p>{selectedRequest.studentName}</p>
                  </div>
                  <div>
                    <span className="font-medium">Student ID:</span>
                    <p>{selectedRequest.studentId}</p>
                  </div>
                  <div>
                    <span className="font-medium">Room:</span>
                    <p>{selectedRequest.roomNo}, {selectedRequest.blockName}</p>
                  </div>
                  <div>
                    <span className="font-medium">Submitted:</span>
                    <p>{new Date(selectedRequest.submittedDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Leave Duration</h4>
                  <p className="text-gray-700">
                    From: {new Date(selectedRequest.fromDate).toLocaleDateString()} at {selectedRequest.fromTime}
                  </p>
                  <p className="text-gray-700">
                    To: {new Date(selectedRequest.toDate).toLocaleDateString()} at {selectedRequest.toTime}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Reason</h4>
                  <p className="text-gray-700">{selectedRequest.reason}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Contact Phone</h4>
                    <p className="text-gray-700">{selectedRequest.contactPhone}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Visiting Address</h4>
                    <p className="text-gray-700">{selectedRequest.visitingAddress}</p>
                  </div>
                </div>

                {selectedRequest.approvedBy && (
                  <div>
                    <h4 className="font-semibold mb-2">
                      {selectedRequest.status === 'approved' ? 'Approved by' : 'Reviewed by'}
                    </h4>
                    <p className="text-gray-700">{selectedRequest.approvedBy}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* QR Code Dialog */}
      <Dialog open={showQRDialog} onOpenChange={setShowQRDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>🔲 Outpass QR Code</DialogTitle>
          </DialogHeader>
          {selectedRequest && (
            <div className="text-center space-y-4">
              <div className="w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center mx-auto border-2 border-dashed border-gray-300">
                <QrCode className="w-24 h-24 text-gray-400" />
              </div>
              <div className="bg-blue-50 p-4 rounded-lg text-sm">
                <p><strong>Outpass ID:</strong> {selectedRequest.id}</p>
                <p><strong>Student:</strong> {selectedRequest.studentName} ({selectedRequest.studentId})</p>
                <p><strong>Valid Period:</strong> {new Date(selectedRequest.fromDate).toLocaleDateString()} to {new Date(selectedRequest.toDate).toLocaleDateString()}</p>
                <p><strong>Room:</strong> {selectedRequest.roomNo}, {selectedRequest.blockName}</p>
              </div>
              <p className="text-xs text-gray-500">
                📱 Show this QR code to security for verification during entry/exit
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {filteredRequests.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center text-gray-500">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No outpass requests found</h3>
            <p>Try adjusting your search criteria or submit a new outpass request.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
