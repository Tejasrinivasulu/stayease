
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
import { 
  CreditCard, 
  DollarSign, 
  Calendar, 
  Download, 
  AlertCircle,
  CheckCircle,
  Clock,
  Search,
  ArrowUpDown,
  Receipt,
  FileText
} from 'lucide-react';

interface Bill {
  id: number;
  type: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Unpaid';
  description: string;
  category: string;
}

interface PaymentHistory {
  id: number;
  type: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Failed';
  transactionId: string;
  method: string;
}

export const Payments: React.FC = () => {
  const [bills, setBills] = useState<Bill[]>([
    {
      id: 1,
      type: 'Room Rent',
      amount: 6000,
      dueDate: '2024-12-15',
      status: 'Unpaid',
      description: 'V-Hostel Room 301B - December 2024',
      category: 'accommodation'
    },
    {
      id: 2,
      type: 'Mess Fee',
      amount: 3000,
      dueDate: '2024-12-10',
      status: 'Unpaid',
      description: 'Monthly Veg Plan - December 2024',
      category: 'mess'
    },
    {
      id: 3,
      type: 'Fine',
      amount: 500,
      dueDate: '2024-12-08',
      status: 'Unpaid',
      description: 'Late payment penalty - November 2024',
      category: 'fine'
    }
  ]);

  const [paymentHistory] = useState<PaymentHistory[]>([
    {
      id: 1,
      type: 'Room Rent',
      amount: 6000,
      date: '2024-11-15',
      status: 'Completed',
      transactionId: 'TXN001234567',
      method: 'Credit Card'
    },
    {
      id: 2,
      type: 'Mess Fee',
      amount: 3000,
      date: '2024-11-10',
      status: 'Completed',
      transactionId: 'TXN001234568',
      method: 'UPI'
    },
    {
      id: 3,
      type: 'Fine',
      amount: 200,
      date: '2024-10-25',
      status: 'Failed',
      transactionId: 'TXN001234569',
      method: 'Net Banking'
    }
  ]);

  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const { toast } = useToast();

  const handlePayNow = (bill: Bill) => {
    setSelectedBill(bill);
    setShowPaymentModal(true);
  };

  const handlePayment = () => {
    if (!paymentForm.cardNumber || !paymentForm.expiry || !paymentForm.cvv || !paymentForm.name) {
      toast({
        title: "Incomplete Information",
        description: "Please fill in all payment details.",
        variant: "destructive"
      });
      return;
    }

    // Update bill status to paid
    setBills(prevBills => 
      prevBills.map(bill => 
        bill.id === selectedBill?.id ? { ...bill, status: 'Paid' as const } : bill
      )
    );

    toast({
      title: "Payment Successful!",
      description: `Payment of ₹${selectedBill?.amount} completed successfully.`,
    });

    setShowPaymentModal(false);
    setPaymentForm({ cardNumber: '', expiry: '', cvv: '', name: '' });
    setSelectedBill(null);
  };

  const handleDownloadReceipt = (bill: Bill) => {
    toast({
      title: "Receipt Downloaded",
      description: `Receipt for ${bill.type} has been downloaded as PDF.`,
    });
  };

  const filteredHistory = paymentHistory
    .filter(payment => 
      payment.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortBy === 'amount') {
        comparison = a.amount - b.amount;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  const totalPending = bills.filter(b => b.status === 'Unpaid').reduce((sum, bill) => sum + bill.amount, 0);
  const overdueCount = bills.filter(b => b.status === 'Unpaid' && new Date(b.dueDate) < new Date()).length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600">Manage your hostel payments and billing</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="destructive" className="flex items-center gap-1">
            <AlertCircle className="w-4 h-4" />
            {overdueCount} Overdue
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1">
            <DollarSign className="w-4 h-4" />
            ₹{totalPending} Pending
          </Badge>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-red-600 font-medium">Total Pending</p>
                <p className="text-2xl font-bold text-red-700">₹{totalPending}</p>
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
                <p className="text-sm text-green-600 font-medium">This Month Paid</p>
                <p className="text-2xl font-bold text-green-700">₹9,000</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-blue-600 font-medium">Total Paid</p>
                <p className="text-2xl font-bold text-blue-700">₹54,000</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-yellow-600 font-medium">Overdue Bills</p>
                <p className="text-2xl font-bold text-yellow-700">{overdueCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="bills" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="bills">Current Bills</TabsTrigger>
          <TabsTrigger value="history">Payment History</TabsTrigger>
        </TabsList>

        <TabsContent value="bills" className="space-y-4">
          <div className="space-y-4">
            {bills.map((bill) => (
              <Card key={bill.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-xl font-semibold">{bill.type}</h3>
                        <Badge variant={bill.status === 'Paid' ? 'default' : 'destructive'}>
                          {bill.status}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {bill.category}
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-3">{bill.description}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        Due: {new Date(bill.dueDate).toLocaleDateString()}
                        {new Date(bill.dueDate) < new Date() && bill.status === 'Unpaid' && (
                          <span className="text-red-500 font-medium">(Overdue)</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-green-600 mb-4">₹{bill.amount}</div>
                      <div className="flex gap-2">
                        {bill.status === 'Unpaid' ? (
                          <Button onClick={() => handlePayNow(bill)} className="bg-green-600 hover:bg-green-700">
                            <CreditCard className="w-4 h-4 mr-2" />
                            Pay Now
                          </Button>
                        ) : (
                          <Button variant="outline" onClick={() => handleDownloadReceipt(bill)}>
                            <Download className="w-4 h-4 mr-2" />
                            Download Receipt
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSortBy('date');
                setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
              }}
            >
              <ArrowUpDown className="w-4 h-4 mr-2" />
              Sort by Date
            </Button>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredHistory.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.type}</TableCell>
                    <TableCell className="font-semibold">₹{payment.amount}</TableCell>
                    <TableCell>{new Date(payment.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge variant={payment.status === 'Completed' ? 'default' : 'destructive'}>
                        {payment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{payment.method}</TableCell>
                    <TableCell className="font-mono text-sm">{payment.transactionId}</TableCell>
                    <TableCell>
                      {payment.status === 'Completed' && (
                        <Button variant="outline" size="sm">
                          <FileText className="w-4 h-4 mr-1" />
                          Receipt
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Payment Modal */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Payment</DialogTitle>
          </DialogHeader>
          {selectedBill && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold">{selectedBill.type}</h4>
                <p className="text-sm text-gray-600">{selectedBill.description}</p>
                <p className="text-2xl font-bold text-green-600 mt-2">₹{selectedBill.amount}</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Cardholder Name</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={paymentForm.name}
                    onChange={(e) => setPaymentForm({...paymentForm, name: e.target.value})}
                  />
                </div>
                
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={paymentForm.cardNumber}
                    onChange={(e) => setPaymentForm({...paymentForm, cardNumber: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      value={paymentForm.expiry}
                      onChange={(e) => setPaymentForm({...paymentForm, expiry: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={paymentForm.cvv}
                      onChange={(e) => setPaymentForm({...paymentForm, cvv: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPaymentModal(false)}>
              Cancel
            </Button>
            <Button onClick={handlePayment} className="bg-green-600 hover:bg-green-700">
              <CreditCard className="w-4 h-4 mr-2" />
              Confirm Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
