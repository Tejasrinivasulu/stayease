
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  MessageSquare, 
  Plus, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Filter,
  Search,
  Calendar,
  Wifi,
  Utensils,
  Zap,
  Wrench,
  Upload,
  Image as ImageIcon
} from 'lucide-react';

interface Complaint {
  id: string;
  title: string;
  category: 'Wi-Fi' | 'Mess' | 'Electricity' | 'Plumbing' | 'Other';
  description: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  dateSubmitted: string;
  lastUpdated: string;
  image?: string;
}

export const Complaints: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showNewComplaintDialog, setShowNewComplaintDialog] = useState(false);
  const [complaints, setComplaints] = useState<Complaint[]>([
    {
      id: 'CMP001',
      title: 'WiFi Connection Issues in Room 301B',
      category: 'Wi-Fi',
      description: 'Internet connection is very slow and frequently disconnects. Unable to attend online classes properly.',
      status: 'In Progress',
      dateSubmitted: '2024-12-10',
      lastUpdated: '2024-12-12'
    },
    {
      id: 'CMP002',
      title: 'Water Pressure Problem in Bathroom',
      category: 'Plumbing',
      description: 'Very low water pressure in bathroom taps and shower. Sometimes no water comes out at all.',
      status: 'Resolved',
      dateSubmitted: '2024-12-08',
      lastUpdated: '2024-12-11'
    },
    {
      id: 'CMP003',
      title: 'Poor Food Quality in Mess',
      category: 'Mess',
      description: 'Food served yesterday was undercooked and tasted bad. Multiple students complained about stomach issues.',
      status: 'Pending',
      dateSubmitted: '2024-12-05',
      lastUpdated: '2024-12-05'
    },
    {
      id: 'CMP004',
      title: 'Electricity Fluctuation in Block A',
      category: 'Electricity',
      description: 'Frequent power cuts and voltage fluctuations causing damage to electronic devices.',
      status: 'In Progress',
      dateSubmitted: '2024-12-03',
      lastUpdated: '2024-12-07'
    }
  ]);

  const [newComplaint, setNewComplaint] = useState({
    title: '',
    category: '',
    description: '',
    image: null as File | null
  });
  const { toast } = useToast();

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || complaint.status.toLowerCase().replace(' ', '') === statusFilter;
    const matchesCategory = categoryFilter === 'all' || complaint.category.toLowerCase() === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleSubmitComplaint = () => {
    if (!newComplaint.title || !newComplaint.category || !newComplaint.description) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const complaintId = `CMP${String(complaints.length + 1).padStart(3, '0')}`;
    const newComplaintData: Complaint = {
      id: complaintId,
      title: newComplaint.title,
      category: newComplaint.category as Complaint['category'],
      description: newComplaint.description,
      status: 'Pending',
      dateSubmitted: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    setComplaints([newComplaintData, ...complaints]);

    toast({
      title: "Complaint Submitted Successfully",
      description: `Your complaint has been submitted with ID: ${complaintId}. You will receive updates via email.`,
    });

    setNewComplaint({ title: '', category: '', description: '', image: null });
    setShowNewComplaintDialog(false);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setNewComplaint({...newComplaint, image: file});
      toast({
        title: "Image Uploaded",
        description: `Image "${file.name}" has been attached to your complaint.`,
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'Pending': { variant: 'destructive' as const, icon: AlertTriangle, bg: 'bg-red-50' },
      'In Progress': { variant: 'default' as const, icon: Clock, bg: 'bg-blue-50' },
      'Resolved': { variant: 'secondary' as const, icon: CheckCircle, bg: 'bg-green-50' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig['Pending'];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {status}
      </Badge>
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'wi-fi': return <Wifi className="w-5 h-5 text-blue-600" />;
      case 'mess': return <Utensils className="w-5 h-5 text-orange-600" />;
      case 'electricity': return <Zap className="w-5 h-5 text-yellow-600" />;
      case 'plumbing': return <Wrench className="w-5 h-5 text-green-600" />;
      default: return <MessageSquare className="w-5 h-5 text-gray-600" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'wi-fi': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'mess': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'electricity': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'plumbing': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const statusStats = {
    pending: complaints.filter(c => c.status === 'Pending').length,
    inProgress: complaints.filter(c => c.status === 'In Progress').length,
    resolved: complaints.filter(c => c.status === 'Resolved').length
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Complaints & Issues</h1>
          <p className="text-gray-600">Report and track your hostel-related complaints</p>
        </div>
        <Dialog open={showNewComplaintDialog} onOpenChange={setShowNewComplaintDialog}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Submit Complaint
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Submit New Complaint</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Complaint Title *</Label>
                <Input
                  id="title"
                  placeholder="Brief description of the issue"
                  value={newComplaint.title}
                  onChange={(e) => setNewComplaint({...newComplaint, title: e.target.value})}
                />
              </div>
              
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select value={newComplaint.category} onValueChange={(value) => setNewComplaint({...newComplaint, category: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select complaint category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Wi-Fi">
                      <div className="flex items-center gap-2">
                        <Wifi className="w-4 h-4" />
                        Wi-Fi Issues
                      </div>
                    </SelectItem>
                    <SelectItem value="Mess">
                      <div className="flex items-center gap-2">
                        <Utensils className="w-4 h-4" />
                        Mess Related
                      </div>
                    </SelectItem>
                    <SelectItem value="Electricity">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        Electricity Problems
                      </div>
                    </SelectItem>
                    <SelectItem value="Plumbing">
                      <div className="flex items-center gap-2">
                        <Wrench className="w-4 h-4" />
                        Plumbing Issues
                      </div>
                    </SelectItem>
                    <SelectItem value="Other">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Other Issues
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Detailed Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Provide detailed information about the issue..."
                  value={newComplaint.description}
                  onChange={(e) => setNewComplaint({...newComplaint, description: e.target.value})}
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="image">Upload Image (Optional)</Label>
                <div className="mt-2">
                  <input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button 
                    variant="outline" 
                    onClick={() => document.getElementById('image')?.click()}
                    className="w-full"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {newComplaint.image ? newComplaint.image.name : 'Choose Image'}
                  </Button>
                </div>
                {newComplaint.image && (
                  <div className="mt-2 flex items-center gap-2 text-sm text-green-600">
                    <ImageIcon className="w-4 h-4" />
                    Image attached successfully
                  </div>
                )}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">Important Notes:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Be specific and detailed in your description</li>
                  <li>• Include your room number if relevant</li>
                  <li>• Attach photos if they help explain the issue</li>
                  <li>• You'll receive updates via email and dashboard</li>
                </ul>
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleSubmitComplaint} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Submit Complaint
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowNewComplaintDialog(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-red-600 font-medium">Pending</p>
                <p className="text-2xl font-bold text-red-700">{statusStats.pending}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-blue-600 font-medium">In Progress</p>
                <p className="text-2xl font-bold text-blue-700">{statusStats.inProgress}</p>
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
                <p className="text-sm text-green-600 font-medium">Resolved</p>
                <p className="text-2xl font-bold text-green-700">{statusStats.resolved}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-purple-600 font-medium">Total</p>
                <p className="text-2xl font-bold text-purple-700">{complaints.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search complaints..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="inprogress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="wi-fi">Wi-Fi</SelectItem>
                <SelectItem value="mess">Mess</SelectItem>
                <SelectItem value="electricity">Electricity</SelectItem>
                <SelectItem value="plumbing">Plumbing</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Complaints List */}
      <div className="space-y-4">
        {filteredComplaints.map((complaint) => (
          <Card key={complaint.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-start gap-3 flex-1">
                  {getCategoryIcon(complaint.category)}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg text-gray-900">{complaint.title}</h3>
                      {getStatusBadge(complaint.status)}
                      <Badge className={getCategoryColor(complaint.category)}>
                        {complaint.category}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-3 leading-relaxed">{complaint.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Submitted: {new Date(complaint.dateSubmitted).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Updated: {new Date(complaint.lastUpdated).toLocaleDateString()}
                      </div>
                      <div className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">
                        #{complaint.id}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredComplaints.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center text-gray-500">
            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No complaints found</h3>
            <p>Try adjusting your search or filter criteria, or submit a new complaint.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
