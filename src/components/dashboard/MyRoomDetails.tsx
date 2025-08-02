import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { 
  Home, 
  Users, 
  Calendar, 
  CreditCard, 
  Thermometer, 
  Droplets, 
  Zap,
  Phone,
  Mail,
  MapPin,
  Clock,
  Settings,
  AlertTriangle,
  CheckCircle,
  FileText,
  Camera,
  Wrench,
  Wifi
} from 'lucide-react';

const roomData = {
  hostelName: 'V-Hostel',
  roomNumber: '301B',
  floor: 3,
  sharing: 'Double',
  rent: 6000,
  checkInDate: '2024-01-15',
  checkOutDate: '2024-12-15',
  roommates: [
    { name: 'Alex Johnson', phone: '+91 9876543210', email: 'alex@example.com', course: 'B.Tech CSE' }
  ],
  facilities: [
    { name: 'WiFi', status: 'Active', icon: Wifi, condition: 'Good' },
    { name: 'Water Supply', status: 'Good', icon: Droplets, condition: 'Excellent' },
    { name: 'AC', status: 'Working', icon: Thermometer, condition: 'Good' }
  ],
  paymentHistory: [
    { date: '2024-12-01', amount: 6000, status: 'Paid', type: 'Room Rent' },
    { date: '2024-11-01', amount: 6000, status: 'Paid', type: 'Room Rent' },
    { date: '2024-10-01', amount: 6000, status: 'Paid', type: 'Room Rent' }
  ],
  maintenanceRequests: [
    { id: 1, issue: 'AC not cooling properly', status: 'In Progress', date: '2024-12-10', priority: 'Medium' },
    { id: 2, issue: 'WiFi connection slow', status: 'Resolved', date: '2024-12-05', priority: 'Low' }
  ]
};

export const MyRoomDetails: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'roommates' | 'payments' | 'maintenance'>('overview');
  const [maintenanceIssue, setMaintenanceIssue] = useState('');
  const [maintenanceDescription, setMaintenanceDescription] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const getDaysRemaining = () => {
    const checkOut = new Date(roomData.checkOutDate);
    const today = new Date();
    const diffTime = checkOut.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const getOccupancyProgress = () => {
    const checkIn = new Date(roomData.checkInDate);
    const checkOut = new Date(roomData.checkOutDate);
    const today = new Date();
    
    const totalDays = (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24);
    const daysPassed = (today.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24);
    
    return Math.min(Math.max((daysPassed / totalDays) * 100, 0), 100);
  };

  const handleExtendStay = () => {
    toast({
      title: "Extension Request Sent",
      description: "Your room extension request has been submitted for approval.",
    });
  };

  const handleMaintenanceRequest = () => {
    if (!maintenanceIssue.trim() || !maintenanceDescription.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Maintenance Request Submitted",
      description: "Your maintenance request has been submitted successfully.",
    });
    
    setMaintenanceIssue('');
    setMaintenanceDescription('');
    setIsDialogOpen(false);
  };

  const handleRoomTransfer = () => {
    toast({
      title: "Room Transfer Request",
      description: "Room transfer request form will be available soon.",
    });
  };

  const handleInventoryCheck = () => {
    toast({
      title: "Inventory Verification",
      description: "Room inventory verification has been requested.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">My Room Details</h1>
        <div className="flex gap-2">
          <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
            <Home className="w-4 h-4 mr-1" />
            Currently Occupied
          </Badge>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Wrench className="w-4 h-4 mr-1" />
                Report Issue
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Report Maintenance Issue</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Issue Type</label>
                  <Input
                    placeholder="e.g., AC, Plumbing, Electrical"
                    value={maintenanceIssue}
                    onChange={(e) => setMaintenanceIssue(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Description</label>
                  <Textarea
                    placeholder="Describe the issue in detail..."
                    value={maintenanceDescription}
                    onChange={(e) => setMaintenanceDescription(e.target.value)}
                    rows={4}
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleMaintenanceRequest}>Submit Request</Button>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Room Overview Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Home className="w-5 h-5" />
              Room Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <span className="text-gray-600 text-sm">Hostel</span>
                <p className="font-semibold">{roomData.hostelName}</p>
              </div>
              <div>
                <span className="text-gray-600 text-sm">Room Number</span>
                <p className="font-semibold">{roomData.roomNumber}</p>
              </div>
              <div>
                <span className="text-gray-600 text-sm">Floor</span>
                <p className="font-semibold">{roomData.floor}</p>
              </div>
              <div>
                <span className="text-gray-600 text-sm">Sharing</span>
                <p className="font-semibold">{roomData.sharing}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-gray-600 text-sm">Check-in Date</span>
                <p className="font-semibold">{new Date(roomData.checkInDate).toLocaleDateString()}</p>
              </div>
              <div>
                <span className="text-gray-600 text-sm">Check-out Date</span>
                <p className="font-semibold">{new Date(roomData.checkOutDate).toLocaleDateString()}</p>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600 text-sm">Stay Progress</span>
                <span className="text-sm font-medium">{getDaysRemaining()} days remaining</span>
              </div>
              <Progress value={getOccupancyProgress()} className="h-2" />
            </div>

            <div className="flex gap-2 pt-4">
              <Button variant="outline" size="sm" onClick={handleRoomTransfer}>
                <FileText className="w-4 h-4 mr-1" />
                Transfer Request
              </Button>
              <Button variant="outline" size="sm" onClick={handleInventoryCheck}>
                <CheckCircle className="w-4 h-4 mr-1" />
                Verify Inventory
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Monthly Rent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">₹{roomData.rent}</div>
              <p className="text-gray-600 text-sm">per month</p>
              <Button className="w-full mt-4" onClick={handleExtendStay}>
                <Calendar className="w-4 h-4 mr-2" />
                Extend Stay
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        {[
          { id: 'overview', label: 'Overview', icon: Home },
          { id: 'roommates', label: 'Roommates', icon: Users },
          { id: 'payments', label: 'Payments', icon: CreditCard },
          { id: 'maintenance', label: 'Maintenance', icon: Wrench }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <Card>
          <CardHeader>
            <CardTitle>Room Facilities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {roomData.facilities.map((facility) => (
                <div key={facility.name} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <facility.icon className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">{facility.name}</p>
                    <p className="text-sm text-green-600">{facility.status}</p>
                    <p className="text-xs text-gray-500">Condition: {facility.condition}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'roommates' && (
        <Card>
          <CardHeader>
            <CardTitle>Roommates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {roomData.roommates.map((roommate, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{roommate.name}</h3>
                    <p className="text-sm text-gray-600">{roommate.course}</p>
                    <div className="flex gap-4 mt-2">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        {roommate.phone}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Mail className="w-4 h-4" />
                        {roommate.email}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'payments' && (
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {roomData.paymentHistory.map((payment, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">{payment.type}</p>
                      <p className="text-sm text-gray-600">{new Date(payment.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{payment.amount}</p>
                    <Badge variant="default" className="bg-green-100 text-green-800">
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'maintenance' && (
        <Card>
          <CardHeader>
            <CardTitle>Maintenance Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {roomData.maintenanceRequests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{request.issue}</p>
                      <p className="text-sm text-gray-600">{request.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={request.status === 'Resolved' ? 'default' : 'secondary'} className={request.status === 'Resolved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                      {request.status}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">Priority: {request.priority}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
