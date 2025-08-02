import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { BarChart3, Download, TrendingUp, Users, Building, Utensils, CalendarIcon, FileText, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { exportToPDF, exportToExcel, exportAnalyticsData } from '@/utils/exportUtils';
import { useToast } from '@/hooks/use-toast';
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
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart
} from 'recharts';

const occupancyData = [
  { month: 'Jan', blockA: 180, blockB: 140, blockC: 160, blockD: 200 },
  { month: 'Feb', blockA: 185, blockB: 145, blockC: 165, blockD: 205 },
  { month: 'Mar', blockA: 190, blockB: 150, blockC: 170, blockD: 210 },
  { month: 'Apr', blockA: 195, blockB: 155, blockC: 175, blockD: 215 },
  { month: 'May', blockA: 188, blockB: 148, blockC: 168, blockD: 208 },
  { month: 'Jun', blockA: 192, blockB: 152, blockC: 172, blockD: 212 }
];

const messUsageData = [
  { name: 'Monthly Plan', value: 65, color: '#3b82f6' },
  { name: 'Semester Plan', value: 25, color: '#10b981' },
  { name: 'Daily Plan', value: 10, color: '#f59e0b' }
];

const complaintTrendsData = [
  { month: 'Jan', resolved: 120, pending: 15, inProgress: 25 },
  { month: 'Feb', resolved: 135, pending: 12, inProgress: 20 },
  { month: 'Mar', resolved: 128, pending: 18, inProgress: 22 },
  { month: 'Apr', resolved: 145, pending: 10, inProgress: 15 },
  { month: 'May', resolved: 150, pending: 8, inProgress: 12 },
  { month: 'Jun', resolved: 160, pending: 5, inProgress: 10 }
];

const inflowOutflowData = [
  { month: 'Jan', inflow: 45, outflow: 20 },
  { month: 'Feb', inflow: 52, outflow: 18 },
  { month: 'Mar', inflow: 38, outflow: 25 },
  { month: 'Apr', inflow: 65, outflow: 15 },
  { month: 'May', inflow: 72, outflow: 22 },
  { month: 'Jun', inflow: 48, outflow: 28 }
];

interface CustomReport {
  id: number;
  name: string;
  description: string;
  type: string;
  parameters: string;
  createdDate: string;
  lastRun: string;
}

export const AnalyticsReports = () => {
  const [dateRange, setDateRange] = useState('6months');
  const [reportType, setReportType] = useState('occupancy');
  const [date, setDate] = useState<Date>();
  const [customReports, setCustomReports] = useState<CustomReport[]>([
    {
      id: 1,
      name: 'Monthly Revenue Report',
      description: 'Detailed revenue breakdown by month and hostel block',
      type: 'Financial',
      parameters: 'Month, Block, Payment Type',
      createdDate: '2024-01-10',
      lastRun: '2024-01-15'
    },
    {
      id: 2,
      name: 'Student Satisfaction Survey',
      description: 'Quarterly satisfaction analysis with ratings and feedback',
      type: 'Survey',
      parameters: 'Quarter, Block, Rating Category',
      createdDate: '2024-01-05',
      lastRun: '2024-01-12'
    }
  ]);

  const [showAddReportDialog, setShowAddReportDialog] = useState(false);
  const [showEditReportDialog, setShowEditReportDialog] = useState(false);
  const [showViewReportDialog, setShowViewReportDialog] = useState(false);
  const [showDeleteReportDialog, setShowDeleteReportDialog] = useState(false);
  const [selectedReport, setSelectedReport] = useState<CustomReport | null>(null);
  const [newReport, setNewReport] = useState<Partial<CustomReport>>({});
  const { toast } = useToast();

  const handleAddReport = () => {
    if (!newReport.name || !newReport.description) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const report: CustomReport = {
      id: Math.max(...customReports.map(r => r.id)) + 1,
      name: newReport.name || '',
      description: newReport.description || '',
      type: newReport.type || 'Custom',
      parameters: newReport.parameters || 'Default',
      createdDate: new Date().toISOString().split('T')[0],
      lastRun: 'Never'
    };

    setCustomReports([...customReports, report]);
    setNewReport({});
    setShowAddReportDialog(false);
    toast({
      title: "Report Created",
      description: `"${report.name}" has been created successfully.`
    });
  };

  const handleEditReport = () => {
    if (!selectedReport) return;

    setCustomReports(customReports.map(report => 
      report.id === selectedReport.id ? selectedReport : report
    ));
    setShowEditReportDialog(false);
    toast({
      title: "Report Updated",
      description: `"${selectedReport.name}" has been updated successfully.`
    });
  };

  const handleDeleteReport = () => {
    if (!selectedReport) return;

    setCustomReports(customReports.filter(report => report.id !== selectedReport.id));
    setShowDeleteReportDialog(false);
    setSelectedReport(null);
    toast({
      title: "Report Deleted",
      description: `"${selectedReport.name}" has been deleted successfully.`
    });
  };

  const handleRunReport = (report: CustomReport) => {
    const updatedReports = customReports.map(r => 
      r.id === report.id 
        ? { ...r, lastRun: new Date().toISOString().split('T')[0] }
        : r
    );
    setCustomReports(updatedReports);
    
    toast({
      title: "Report Generated",
      description: `"${report.name}" has been generated successfully.`
    });
  };

  const exportAnalyticsPDF = () => {
    const { data, headers, title } = exportAnalyticsData(reportType);
    exportToPDF(data, headers, `analytics_${reportType}`, title);
    toast({
      title: "PDF Export Complete",
      description: `${title} has been exported to PDF successfully.`,
    });
  };

  const exportAnalyticsExcel = () => {
    const { data, headers, title } = exportAnalyticsData(reportType);
    exportToExcel(data, headers, `analytics_${reportType}`, 'Analytics');
    toast({
      title: "Excel Export Complete",
      description: `${title} has been exported to Excel successfully.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Analytics & Reports</h1>
          <p className="text-muted-foreground">Comprehensive data insights and reporting</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportAnalyticsPDF}>
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" onClick={exportAnalyticsExcel}>
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Button onClick={() => setShowAddReportDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Occupancy</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89.2%</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2.1% from last month
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Student Satisfaction</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.3/5</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +0.2 from last month
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mess Utilization</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">76%</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +5.3% from last month
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolution Time</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.4 days</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              -0.3 days improvement
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Custom Reports Management */}
      <Card>
        <CardHeader>
          <CardTitle>Custom Reports</CardTitle>
          <CardDescription>Manage and run custom analytics reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {customReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{report.name}</h4>
                    <Badge variant="outline">{report.type}</Badge>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{report.description}</p>
                  <div className="flex gap-4 text-xs text-gray-400 mt-2">
                    <span>Created: {report.createdDate}</span>
                    <span>Last Run: {report.lastRun}</span>
                    <span>Parameters: {report.parameters}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" onClick={() => handleRunReport(report)}>
                    Run Report
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => {
                      setSelectedReport(report);
                      setShowViewReportDialog(true);
                    }}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => {
                      setSelectedReport(report);
                      setShowEditReportDialog(true);
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => {
                      setSelectedReport(report);
                      setShowDeleteReportDialog(true);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Report Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select report type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="occupancy">Occupancy Reports</SelectItem>
                <SelectItem value="complaints">Complaints Analysis</SelectItem>
                <SelectItem value="mess">Mess Usage Reports</SelectItem>
                <SelectItem value="financial">Financial Reports</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">1 Month</SelectItem>
                <SelectItem value="3months">3 Months</SelectItem>
                <SelectItem value="6months">6 Months</SelectItem>
                <SelectItem value="1year">1 Year</SelectItem>
              </SelectContent>
            </Select>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-48 justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid - keep existing charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Hostel Occupancy Trends</CardTitle>
            <CardDescription>Monthly occupancy across all blocks</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={occupancyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="blockA" stackId="1" stroke="#3b82f6" fill="#3b82f6" />
                <Area type="monotone" dataKey="blockB" stackId="1" stroke="#10b981" fill="#10b981" />
                <Area type="monotone" dataKey="blockC" stackId="1" stroke="#f59e0b" fill="#f59e0b" />
                <Area type="monotone" dataKey="blockD" stackId="1" stroke="#ef4444" fill="#ef4444" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mess Plan Distribution</CardTitle>
            <CardDescription>Student preferences for meal plans</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={messUsageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {messUsageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-4">
              {messUsageData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}: {item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Complaint Resolution Trends</CardTitle>
            <CardDescription>Monthly complaint handling statistics</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={complaintTrendsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="resolved" fill="#22c55e" name="Resolved" />
                <Bar dataKey="inProgress" fill="#f59e0b" name="In Progress" />
                <Bar dataKey="pending" fill="#ef4444" name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Student Movement Analysis</CardTitle>
            <CardDescription>Monthly admissions vs departures</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={inflowOutflowData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="inflow" 
                  stroke="#22c55e" 
                  strokeWidth={3}
                  name="New Admissions"
                />
                <Line 
                  type="monotone" 
                  dataKey="outflow" 
                  stroke="#ef4444" 
                  strokeWidth={3}
                  name="Departures"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Summary Report - keep existing */}
      <Card>
        <CardHeader>
          <CardTitle>Executive Summary</CardTitle>
          <CardDescription>Key insights and recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-green-500">Positive Trend</Badge>
              </div>
              <p className="text-sm text-green-800">
                Overall occupancy has increased by 2.1% this month, with Block D showing the highest growth at 95% capacity.
              </p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-blue-500">Insight</Badge>
              </div>
              <p className="text-sm text-blue-800">
                Mess plan adoption has improved significantly, with 76% of students now using monthly or semester plans.
              </p>
            </div>
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-orange-500">Action Required</Badge>
              </div>
              <p className="text-sm text-orange-800">
                Block C maintenance requests have increased by 15%. Consider scheduling proactive maintenance checks.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Report Dialog */}
      <Dialog open={showAddReportDialog} onOpenChange={setShowAddReportDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Create Custom Report</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="reportName">Report Name</Label>
              <Input
                id="reportName"
                value={newReport.name || ''}
                onChange={(e) => setNewReport({...newReport, name: e.target.value})}
                placeholder="Enter report name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reportDescription">Description</Label>
              <Textarea
                id="reportDescription"
                value={newReport.description || ''}
                onChange={(e) => setNewReport({...newReport, description: e.target.value})}
                placeholder="Describe what this report will analyze"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="reportType">Report Type</Label>
                <Select value={newReport.type} onValueChange={(value) => setNewReport({...newReport, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Financial">Financial</SelectItem>
                    <SelectItem value="Occupancy">Occupancy</SelectItem>
                    <SelectItem value="Survey">Survey</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                    <SelectItem value="Custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="reportParameters">Parameters</Label>
                <Input
                  id="reportParameters"
                  value={newReport.parameters || ''}
                  onChange={(e) => setNewReport({...newReport, parameters: e.target.value})}
                  placeholder="e.g., Month, Block, Category"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddReportDialog(false)}>Cancel</Button>
            <Button onClick={handleAddReport}>Create Report</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Report Dialog */}
      <Dialog open={showEditReportDialog} onOpenChange={setShowEditReportDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Report</DialogTitle>
          </DialogHeader>
          {selectedReport && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="editReportName">Report Name</Label>
                <Input
                  id="editReportName"
                  value={selectedReport.name}
                  onChange={(e) => setSelectedReport({...selectedReport, name: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="editReportDescription">Description</Label>
                <Textarea
                  id="editReportDescription"
                  value={selectedReport.description}
                  onChange={(e) => setSelectedReport({...selectedReport, description: e.target.value})}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="editReportType">Report Type</Label>
                  <Select value={selectedReport.type} onValueChange={(value) => setSelectedReport({...selectedReport, type: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Financial">Financial</SelectItem>
                      <SelectItem value="Occupancy">Occupancy</SelectItem>
                      <SelectItem value="Survey">Survey</SelectItem>
                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                      <SelectItem value="Custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="editReportParameters">Parameters</Label>
                  <Input
                    id="editReportParameters"
                    value={selectedReport.parameters}
                    onChange={(e) => setSelectedReport({...selectedReport, parameters: e.target.value})}
                  />
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditReportDialog(false)}>Cancel</Button>
            <Button onClick={handleEditReport}>Update Report</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Report Dialog */}
      <Dialog open={showViewReportDialog} onOpenChange={setShowViewReportDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Report Details</DialogTitle>
          </DialogHeader>
          {selectedReport && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">{selectedReport.name}</h3>
                <Badge variant="outline" className="mt-1">{selectedReport.type}</Badge>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p>{selectedReport.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Parameters:</span>
                  <p>{selectedReport.parameters}</p>
                </div>
                <div>
                  <span className="font-medium">Created:</span>
                  <p>{selectedReport.createdDate}</p>
                </div>
                <div>
                  <span className="font-medium">Last Run:</span>
                  <p>{selectedReport.lastRun}</p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setShowViewReportDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteReportDialog} onOpenChange={setShowDeleteReportDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Report</DialogTitle>
          </DialogHeader>
          <p>Are you sure you want to delete this custom report? This action cannot be undone.</p>
          {selectedReport && (
            <div className="bg-red-50 p-3 rounded border border-red-200">
              <p className="font-medium">{selectedReport.name}</p>
              <p className="text-sm text-red-600">{selectedReport.type} • Created: {selectedReport.createdDate}</p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteReportDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteReport}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
