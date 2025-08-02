import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { exportToPDF, exportToExcel, exportPaymentsData } from '@/utils/exportUtils';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Download,
  RefreshCw,
  CreditCard,
  Calendar,
  Building,
  Receipt,
  Settings,
  FileText,
  Edit,
  Trash2,
  Eye,
  Plus
} from 'lucide-react';

interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  hostel: string;
  room: string;
  type: 'Room Rent' | 'Mess Fee' | 'Fine' | 'Security Deposit';
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed' | 'Refunded';
  date: string;
  transactionId: string;
  paymentMethod: string;
}

interface PaymentStats {
  totalRevenue: number;
  monthlyRevenue: number;
  pendingPayments: number;
  failedPayments: number;
  completedPayments: number;
  refundedAmount: number;
}

export const AdminPayments: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: '1',
      studentId: 'STU001',
      studentName: 'John Doe',
      hostel: 'V-Hostel',
      room: '301B',
      type: 'Room Rent',
      amount: 6000,
      status: 'Completed',
      date: '2024-12-15',
      transactionId: 'TXN123456789',
      paymentMethod: 'Credit Card'
    },
    {
      id: '2',
      studentId: 'STU002',
      studentName: 'Jane Smith',
      hostel: 'A-Block Girls',
      room: '205A',
      type: 'Mess Fee',
      amount: 3000,
      status: 'Pending',
      date: '2024-12-14',
      transactionId: 'TXN123456790',
      paymentMethod: 'UPI'
    },
    {
      id: '3',
      studentId: 'STU003',
      studentName: 'Mike Johnson',
      hostel: 'B-Block Boys',
      room: '102C',
      type: 'Fine',
      amount: 500,
      status: 'Failed',
      date: '2024-12-13',
      transactionId: 'TXN123456791',
      paymentMethod: 'Net Banking'
    },
    {
      id: '4',
      studentId: 'STU004',
      studentName: 'Sarah Wilson',
      hostel: 'C-Block Girls',
      room: '403B',
      type: 'Security Deposit',
      amount: 5000,
      status: 'Refunded',
      date: '2024-12-12',
      transactionId: 'TXN123456792',
      paymentMethod: 'Credit Card'
    }
  ]);

  const [stats] = useState<PaymentStats>({
    totalRevenue: 2450000,
    monthlyRevenue: 185000,
    pendingPayments: 12500,
    failedPayments: 3200,
    completedPayments: 168,
    refundedAmount: 15000
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [showRefundDialog, setShowRefundDialog] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [refundAmount, setRefundAmount] = useState('');
  const [refundReason, setRefundReason] = useState('');
  const [newPayment, setNewPayment] = useState<Partial<Payment>>({});
  const { toast } = useToast();

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.hostel.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || payment.status.toLowerCase() === statusFilter;
    const matchesType = typeFilter === 'all' || payment.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'default';
      case 'Pending': return 'secondary';
      case 'Failed': return 'destructive';
      case 'Refunded': return 'outline';
      default: return 'default';
    }
  };

  const handleAddPayment = () => {
    if (!newPayment.studentName || !newPayment.amount) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const payment: Payment = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: newPayment.studentId || `STU${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      studentName: newPayment.studentName || '',
      hostel: newPayment.hostel || '',
      room: newPayment.room || '',
      type: newPayment.type || 'Room Rent',
      amount: newPayment.amount || 0,
      status: newPayment.status || 'Pending',
      date: new Date().toISOString().split('T')[0],
      transactionId: `TXN${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      paymentMethod: newPayment.paymentMethod || 'UPI'
    };

    setPayments([...payments, payment]);
    setNewPayment({});
    setShowAddDialog(false);
    toast({
      title: "Payment Added",
      description: `Payment record for ${payment.studentName} has been created successfully.`
    });
  };

  const handleEditPayment = () => {
    if (!selectedPayment) return;

    setPayments(payments.map(payment => 
      payment.id === selectedPayment.id ? selectedPayment : payment
    ));
    setShowEditDialog(false);
    toast({
      title: "Payment Updated",
      description: `Payment record has been updated successfully.`
    });
  };

  const handleDeletePayment = () => {
    if (!selectedPayment) return;

    setPayments(payments.filter(payment => payment.id !== selectedPayment.id));
    setShowDeleteDialog(false);
    setSelectedPayment(null);
    toast({
      title: "Payment Deleted",
      description: `Payment record has been deleted successfully.`
    });
  };

  const handleRefund = () => {
    if (!selectedPayment || !refundAmount || !refundReason) {
      toast({
        title: "Missing Information",
        description: "Please fill in all refund details.",
        variant: "destructive"
      });
      return;
    }

    const updatedPayments = payments.map(payment => 
      payment.id === selectedPayment.id 
        ? { ...payment, status: 'Refunded' as const }
        : payment
    );
    setPayments(updatedPayments);

    toast({
      title: "Refund Processed",
      description: `Refund of ₹${refundAmount} has been initiated for ${selectedPayment.studentName}.`,
    });

    setShowRefundDialog(false);
    setRefundAmount('');
    setRefundReason('');
    setSelectedPayment(null);
  };

  const exportPaymentsPDF = () => {
    const { data, headers, title } = exportPaymentsData();
    exportToPDF(data, headers, 'payments_report', title);
    toast({
      title: "PDF Export Complete",
      description: "Payments report has been exported to PDF successfully.",
    });
  };

  const exportPaymentsExcel = () => {
    const { data, headers, title } = exportPaymentsData();
    exportToExcel(data, headers, 'payments_report', 'Payments');
    toast({
      title: "Excel Export Complete",
      description: "Payments report has been exported to Excel successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payment Management</h1>
          <p className="text-gray-600">Monitor and manage all platform payments</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={exportPaymentsPDF} variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button onClick={exportPaymentsExcel} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Excel
          </Button>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Payment
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-green-600 font-medium">Total Revenue</p>
                <p className="text-2xl font-bold text-green-700">₹{stats.totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-blue-600 font-medium">Monthly Revenue</p>
                <p className="text-2xl font-bold text-blue-700">₹{stats.monthlyRevenue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-yellow-600 font-medium">Pending Payments</p>
                <p className="text-2xl font-bold text-yellow-700">₹{stats.pendingPayments.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-purple-600 font-medium">Completed Payments</p>
                <p className="text-2xl font-bold text-purple-700">{stats.completedPayments}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all-payments" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all-payments">All Payments</TabsTrigger>
          <TabsTrigger value="disputes">Disputes & Refunds</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="all-payments" className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search payments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
                <SelectItem value="refunded">Refunded</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Room Rent">Room Rent</SelectItem>
                <SelectItem value="Mess Fee">Mess Fee</SelectItem>
                <SelectItem value="Fine">Fine</SelectItem>
                <SelectItem value="Security Deposit">Security Deposit</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Payments Table */}
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Hostel & Room</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{payment.studentName}</div>
                        <div className="text-sm text-gray-500">{payment.studentId}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{payment.hostel}</div>
                        <div className="text-sm text-gray-500">Room {payment.room}</div>
                      </div>
                    </TableCell>
                    <TableCell>{payment.type}</TableCell>
                    <TableCell className="font-semibold">₹{payment.amount}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(payment.status)}>
                        {payment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{new Date(payment.date).toLocaleDateString()}</TableCell>
                    <TableCell className="font-mono text-sm">{payment.transactionId}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setSelectedPayment(payment);
                            setShowViewDialog(true);
                          }}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setSelectedPayment(payment);
                            setShowEditDialog(true);
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        {payment.status === 'Completed' && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => {
                              setSelectedPayment(payment);
                              setShowRefundDialog(true);
                            }}
                          >
                            <RefreshCw className="w-4 h-4" />
                          </Button>
                        )}
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setSelectedPayment(payment);
                            setShowDeleteDialog(true);
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="disputes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Disputes & Refund Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Payment Dispute - John Doe</h4>
                    <p className="text-sm text-gray-500">Room rent payment disputed for double charging</p>
                    <p className="text-sm text-gray-500">Amount: ₹6,000 • Date: Dec 10, 2024</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Review</Button>
                    <Button size="sm">Resolve</Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Refund Request - Sarah Wilson</h4>
                    <p className="text-sm text-gray-500">Security deposit refund after hostel vacate</p>
                    <p className="text-sm text-gray-500">Amount: ₹5,000 • Date: Dec 8, 2024</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Review</Button>
                    <Button size="sm">Approve</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Credit Card</span>
                    <span className="font-medium">45%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>UPI</span>
                    <span className="font-medium">35%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Net Banking</span>
                    <span className="font-medium">20%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Success Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600">94.2%</div>
                  <p className="text-gray-500">Overall success rate</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Successful</span>
                      <span className="text-green-600">168 payments</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Failed</span>
                      <span className="text-red-600">11 payments</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add Payment Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add New Payment</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="studentName">Student Name</Label>
                <Input
                  id="studentName"
                  value={newPayment.studentName || ''}
                  onChange={(e) => setNewPayment({...newPayment, studentName: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="studentId">Student ID</Label>
                <Input
                  id="studentId"
                  value={newPayment.studentId || ''}
                  onChange={(e) => setNewPayment({...newPayment, studentId: e.target.value})}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="hostel">Hostel</Label>
                <Input
                  id="hostel"
                  value={newPayment.hostel || ''}
                  onChange={(e) => setNewPayment({...newPayment, hostel: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="room">Room</Label>
                <Input
                  id="room"
                  value={newPayment.room || ''}
                  onChange={(e) => setNewPayment({...newPayment, room: e.target.value})}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="type">Payment Type</Label>
                <Select value={newPayment.type} onValueChange={(value) => setNewPayment({...newPayment, type: value as any})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Room Rent">Room Rent</SelectItem>
                    <SelectItem value="Mess Fee">Mess Fee</SelectItem>
                    <SelectItem value="Fine">Fine</SelectItem>
                    <SelectItem value="Security Deposit">Security Deposit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  value={newPayment.amount || ''}
                  onChange={(e) => setNewPayment({...newPayment, amount: Number(e.target.value)})}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="status">Status</Label>
                <Select value={newPayment.status} onValueChange={(value) => setNewPayment({...newPayment, status: value as any})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="paymentMethod">Payment Method</Label>
                <Select value={newPayment.paymentMethod} onValueChange={(value) => setNewPayment({...newPayment, paymentMethod: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Credit Card">Credit Card</SelectItem>
                    <SelectItem value="UPI">UPI</SelectItem>
                    <SelectItem value="Net Banking">Net Banking</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
            <Button onClick={handleAddPayment}>Add Payment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Payment Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Payment</DialogTitle>
          </DialogHeader>
          {selectedPayment && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="editStudentName">Student Name</Label>
                  <Input
                    id="editStudentName"
                    value={selectedPayment.studentName}
                    onChange={(e) => setSelectedPayment({...selectedPayment, studentName: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="editAmount">Amount</Label>
                  <Input
                    id="editAmount"
                    type="number"
                    value={selectedPayment.amount}
                    onChange={(e) => setSelectedPayment({...selectedPayment, amount: Number(e.target.value)})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="editStatus">Status</Label>
                  <Select value={selectedPayment.status} onValueChange={(value) => setSelectedPayment({...selectedPayment, status: value as any})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="Failed">Failed</SelectItem>
                      <SelectItem value="Refunded">Refunded</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="editPaymentMethod">Payment Method</Label>
                  <Select value={selectedPayment.paymentMethod} onValueChange={(value) => setSelectedPayment({...selectedPayment, paymentMethod: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Credit Card">Credit Card</SelectItem>
                      <SelectItem value="UPI">UPI</SelectItem>
                      <SelectItem value="Net Banking">Net Banking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
            <Button onClick={handleEditPayment}>Update Payment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Payment Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Payment Details</DialogTitle>
          </DialogHeader>
          {selectedPayment && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Transaction ID:</span>
                  <span className="font-mono">{selectedPayment.transactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Student:</span>
                  <span>{selectedPayment.studentName} ({selectedPayment.studentId})</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Hostel:</span>
                  <span>{selectedPayment.hostel} - Room {selectedPayment.room}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Type:</span>
                  <span>{selectedPayment.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Amount:</span>
                  <span className="text-lg font-bold text-green-600">₹{selectedPayment.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Status:</span>
                  <Badge variant={getStatusColor(selectedPayment.status)}>
                    {selectedPayment.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Date:</span>
                  <span>{new Date(selectedPayment.date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Payment Method:</span>
                  <span>{selectedPayment.paymentMethod}</span>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Payment</DialogTitle>
          </DialogHeader>
          <p>Are you sure you want to delete this payment record? This action cannot be undone.</p>
          {selectedPayment && (
            <div className="bg-red-50 p-3 rounded border border-red-200">
              <p className="font-medium">{selectedPayment.studentName}</p>
              <p className="text-sm text-red-600">{selectedPayment.type} - ₹{selectedPayment.amount}</p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeletePayment}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Refund Dialog */}
      <Dialog open={showRefundDialog} onOpenChange={setShowRefundDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Process Refund</DialogTitle>
          </DialogHeader>
          {selectedPayment && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold">{selectedPayment.studentName}</h4>
                <p className="text-sm text-gray-600">{selectedPayment.type} - {selectedPayment.hostel}</p>
                <p className="text-lg font-bold text-green-600">₹{selectedPayment.amount}</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="refundAmount">Refund Amount</Label>
                  <Input
                    id="refundAmount"
                    placeholder="Enter amount to refund"
                    value={refundAmount}
                    onChange={(e) => setRefundAmount(e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="refundReason">Reason for Refund</Label>
                  <Input
                    id="refundReason"
                    placeholder="Enter refund reason"
                    value={refundReason}
                    onChange={(e) => setRefundReason(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRefundDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleRefund} className="bg-red-600 hover:bg-red-700">
              Process Refund
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
