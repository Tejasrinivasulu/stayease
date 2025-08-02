import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3, Download, Calendar, Users, Building, UtensilsCrossed, DollarSign, TrendingUp, FileText, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { exportToPDF, exportToExcel } from '@/utils/exportUtils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const monthlyAttendanceData = [
  { month: 'Jan', present: 228, absent: 20 },
  { month: 'Feb', present: 235, absent: 13 },
  { month: 'Mar', present: 242, absent: 6 },
  { month: 'Apr', present: 238, absent: 10 },
  { month: 'May', present: 245, absent: 3 },
  { month: 'Jun', present: 240, absent: 8 }
];

const roomOccupancyData = [
  { name: 'A Block', occupied: 45, vacant: 5 },
  { name: 'B Block', occupied: 38, vacant: 12 },
  { name: 'C Block', occupied: 42, vacant: 8 }
];

const messSubscriptionData = [
  { name: 'Full Board', value: 120, color: '#8884d8' },
  { name: 'Lunch Only', value: 45, color: '#82ca9d' },
  { name: 'Breakfast + Dinner', value: 60, color: '#ffc658' },
  { name: 'No Subscription', value: 23, color: '#ff7300' }
];

const revenueData = [
  { month: 'Jan', room: 850000, mess: 420000, total: 1270000 },
  { month: 'Feb', room: 850000, mess: 435000, total: 1285000 },
  { month: 'Mar', room: 860000, mess: 440000, total: 1300000 },
  { month: 'Apr', room: 840000, mess: 425000, total: 1265000 },
  { month: 'May', room: 870000, mess: 450000, total: 1320000 },
  { month: 'Jun', room: 880000, mess: 460000, total: 1340000 }
];

const complaintTrendsData = [
  { month: 'Jan', room: 12, mess: 8, maintenance: 5, others: 3 },
  { month: 'Feb', room: 15, mess: 6, maintenance: 8, others: 2 },
  { month: 'Mar', room: 10, mess: 12, maintenance: 4, others: 4 },
  { month: 'Apr', room: 8, mess: 10, maintenance: 6, others: 1 },
  { month: 'May', room: 14, mess: 5, maintenance: 7, others: 3 },
  { month: 'Jun', room: 11, mess: 9, maintenance: 5, others: 2 }
];

export const ReportsStats = () => {
  const { toast } = useToast();
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedReport, setSelectedReport] = useState('overview');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [isGenerating, setIsGenerating] = useState(false);

  const summaryStats = [
    {
      title: 'Total Students',
      value: '248',
      change: '+2.5%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Occupancy Rate',
      value: '86%',
      change: '+1.2%',
      icon: Building,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Monthly Revenue',
      value: '₹13.4L',
      change: '+5.8%',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Mess Subscribers',
      value: '195',
      change: '+3.1%',
      icon: UtensilsCrossed,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const exportWardenReportPDF = () => {
    const reportData = [
      ['Metric', 'Value', 'Change'],
      ['Total Students', '248', '+2.5%'],
      ['Occupancy Rate', '86%', '+1.2%'],
      ['Monthly Revenue', '₹13.4L', '+5.8%'],
      ['Mess Subscribers', '195', '+3.1%']
    ];
    exportToPDF(reportData.slice(1), reportData[0], `warden_${selectedReport}_report`, `Warden ${selectedReport.charAt(0).toUpperCase() + selectedReport.slice(1)} Report`);
    toast({
      title: "PDF Export Complete",
      description: `${selectedReport} report has been exported to PDF successfully.`,
    });
  };

  const exportWardenReportExcel = () => {
    const reportData = [
      ['Metric', 'Value', 'Change'],
      ['Total Students', '248', '+2.5%'],
      ['Occupancy Rate', '86%', '+1.2%'],
      ['Monthly Revenue', '₹13.4L', '+5.8%'],
      ['Mess Subscribers', '195', '+3.1%']
    ];
    exportToExcel(reportData.slice(1), reportData[0], `warden_${selectedReport}_report`, 'Warden Report');
    toast({
      title: "Excel Export Complete",
      description: `${selectedReport} report has been exported to Excel successfully.`,
    });
  };

  const handleExportReport = async () => {
    setIsGenerating(true);
    
    // Simulate report generation
    setTimeout(() => {
      const reportData = {
        period: selectedPeriod,
        type: selectedReport,
        generated: new Date().toISOString(),
        data: {
          summary: summaryStats,
          attendance: monthlyAttendanceData,
          occupancy: roomOccupancyData,
          revenue: revenueData
        }
      };

      const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${selectedReport}_report_${selectedPeriod}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast({
        title: "Report Generated",
        description: `${selectedReport} report has been exported successfully.`,
      });

      setIsGenerating(false);
    }, 2000);
  };

  const handleGenerateCustomReport = async () => {
    if (!dateRange.from || !dateRange.to) {
      toast({
        title: "Date Range Required",
        description: "Please select both start and end dates for the custom report.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    setTimeout(() => {
      toast({
        title: "Custom Report Generated",
        description: `Custom ${selectedReport} report for ${dateRange.from} to ${dateRange.to} has been generated.`,
      });
      setIsGenerating(false);
    }, 2000);
  };

  const refreshData = () => {
    toast({
      title: "Data Refreshed",
      description: "All statistics have been updated with the latest data.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Reports & Statistics</h1>
          <p className="text-muted-foreground">View detailed analytics and generate reports</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={refreshData}>
            <TrendingUp className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button onClick={exportWardenReportPDF} variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button onClick={exportWardenReportExcel} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryStats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className={`p-2 rounded-full ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 text-sm">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">{stat.change}</span>
                <span className="text-muted-foreground">from last period</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Attendance */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Attendance Trends</CardTitle>
            <CardDescription>Student attendance over the past 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyAttendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="present" fill="#10b981" name="Present" />
                <Bar dataKey="absent" fill="#ef4444" name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Room Occupancy */}
        <Card>
          <CardHeader>
            <CardTitle>Block-wise Occupancy</CardTitle>
            <CardDescription>Room occupancy across different blocks</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={roomOccupancyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="occupied" fill="#3b82f6" name="Occupied" />
                <Bar dataKey="vacant" fill="#94a3b8" name="Vacant" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Mess Subscriptions */}
        <Card>
          <CardHeader>
            <CardTitle>Mess Subscription Distribution</CardTitle>
            <CardDescription>Breakdown of mess subscription types</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={messSubscriptionData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {messSubscriptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trends</CardTitle>
            <CardDescription>Monthly revenue from room rent and mess fees</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value) => [`₹${(value as number / 100000).toFixed(1)}L`, '']}
                />
                <Line type="monotone" dataKey="room" stroke="#8884d8" name="Room Rent" />
                <Line type="monotone" dataKey="mess" stroke="#82ca9d" name="Mess Fees" />
                <Line type="monotone" dataKey="total" stroke="#ffc658" name="Total Revenue" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Complaint Trends */}
      <Card>
        <CardHeader>
          <CardTitle>Complaint Trends Analysis</CardTitle>
          <CardDescription>Monthly breakdown of different types of complaints</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={complaintTrendsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="room" fill="#8884d8" name="Room Issues" />
              <Bar dataKey="mess" fill="#82ca9d" name="Mess Issues" />
              <Bar dataKey="maintenance" fill="#ffc658" name="Maintenance" />
              <Bar dataKey="others" fill="#ff7300" name="Others" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Report Generation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Generate Custom Reports
          </CardTitle>
          <CardDescription>Create detailed reports for specific time periods and categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Select value={selectedReport} onValueChange={setSelectedReport}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overview">Overview Report</SelectItem>
                  <SelectItem value="attendance">Attendance Report</SelectItem>
                  <SelectItem value="occupancy">Occupancy Report</SelectItem>
                  <SelectItem value="revenue">Revenue Report</SelectItem>
                  <SelectItem value="complaints">Complaints Report</SelectItem>
                  <SelectItem value="mess">Mess Subscription Report</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1month">Last Month</SelectItem>
                  <SelectItem value="3months">Last 3 Months</SelectItem>
                  <SelectItem value="6months">Last 6 Months</SelectItem>
                  <SelectItem value="1year">Last Year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleExportReport} disabled={isGenerating}>
                <Download className="h-4 w-4 mr-2" />
                {isGenerating ? 'Generating...' : 'Generate & Download'}
              </Button>
            </div>

            {selectedPeriod === 'custom' && (
              <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium">From:</label>
                  <Input
                    type="date"
                    value={dateRange.from}
                    onChange={(e) => setDateRange({...dateRange, from: e.target.value})}
                    className="w-40"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium">To:</label>
                  <Input
                    type="date"
                    value={dateRange.to}
                    onChange={(e) => setDateRange({...dateRange, to: e.target.value})}
                    className="w-40"
                  />
                </div>
                <Button onClick={handleGenerateCustomReport} disabled={isGenerating}>
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Custom Report
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
