
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { FileText, Search, Download, Filter, AlertTriangle, Info, CheckCircle, Eye, Trash2, RefreshCw } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface LogEntry {
  id: number;
  timestamp: string;
  level: string;
  category: string;
  user: string;
  action: string;
  details: string;
  ipAddress: string;
}

export const SystemLogs = () => {
  const [logData, setLogData] = useState<LogEntry[]>([
    {
      id: 1,
      timestamp: '2024-01-15 09:30:25',
      level: 'Info',
      category: 'User Login',
      user: 'john.doe@stayease.com',
      action: 'Warden login successful',
      details: 'Block A dashboard accessed',
      ipAddress: '192.168.1.101'
    },
    {
      id: 2,
      timestamp: '2024-01-15 09:25:10',
      level: 'Success',
      category: 'Room Assignment',
      user: 'admin@stayease.com',
      action: 'Room B-205 assigned to student',
      details: 'Student ID: ST2024045, Duration: Semester',
      ipAddress: '192.168.1.100'
    },
    {
      id: 3,
      timestamp: '2024-01-15 09:20:45',
      level: 'Warning',
      category: 'System Alert',
      user: 'system',
      action: 'High server load detected',
      details: 'CPU usage at 85% for 5 minutes',
      ipAddress: 'localhost'
    },
    {
      id: 4,
      timestamp: '2024-01-15 09:15:30',
      level: 'Info',
      category: 'Outpass Approval',
      user: 'sarah.smith@stayease.com',
      action: 'Outpass approved for student',
      details: 'Student: Alice Johnson, Duration: 2 days',
      ipAddress: '192.168.1.102'
    },
    {
      id: 5,
      timestamp: '2024-01-15 09:10:15',
      level: 'Error',
      category: 'Payment Gateway',
      user: 'student@university.edu',
      action: 'Payment processing failed',
      details: 'Transaction ID: TXN123456, Amount: $500',
      ipAddress: '192.168.1.150'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { toast } = useToast();

  const filteredLogs = logData.filter(log => {
    const matchesSearch = 
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = levelFilter === 'all' || log.level.toLowerCase() === levelFilter;
    const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;
    
    return matchesSearch && matchesLevel && matchesCategory;
  });

  const getLevelIcon = (level: string) => {
    switch (level.toLowerCase()) {
      case 'error':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      default:
        return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  const getLevelBadgeColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'error':
        return 'bg-red-500';
      case 'warning':
        return 'bg-orange-500';
      case 'success':
        return 'bg-green-500';
      default:
        return 'bg-blue-500';
    }
  };

  const handleClearLogs = () => {
    setLogData([]);
    toast({
      title: "Logs Cleared",
      description: "All system logs have been cleared successfully."
    });
  };

  const handleDeleteLog = () => {
    if (!selectedLog) return;

    setLogData(logData.filter(log => log.id !== selectedLog.id));
    setShowDeleteDialog(false);
    setSelectedLog(null);
    toast({
      title: "Log Deleted",
      description: "Log entry has been deleted successfully."
    });
  };

  const handleRefreshLogs = () => {
    // Simulate adding new logs
    const newLog: LogEntry = {
      id: Math.max(...logData.map(l => l.id)) + 1,
      timestamp: new Date().toLocaleString(),
      level: 'Info',
      category: 'System Refresh',
      user: 'admin@stayease.com',
      action: 'Logs refreshed',
      details: 'Manual refresh initiated by administrator',
      ipAddress: '192.168.1.100'
    };

    setLogData([newLog, ...logData]);
    toast({
      title: "Logs Refreshed",
      description: "System logs have been refreshed successfully."
    });
  };

  const exportLogs = () => {
    const dataStr = JSON.stringify(filteredLogs, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `system_logs_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();

    toast({
      title: "Export Complete",
      description: "System logs have been exported successfully."
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">System Logs</h1>
          <p className="text-muted-foreground">Monitor system activities and track user actions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportLogs}>
            <Download className="h-4 w-4 mr-2" />
            Export Logs
          </Button>
          <Button variant="outline" onClick={handleRefreshLogs}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" onClick={handleClearLogs}>
            <Filter className="h-4 w-4 mr-2" />
            Clear All
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Logs Today</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{logData.length}</div>
            <p className="text-xs text-muted-foreground">+{Math.floor(logData.length * 0.1)} from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Error Count</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{logData.filter(l => l.level === 'Error').length}</div>
            <p className="text-xs text-muted-foreground">-1 from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Set(logData.map(l => l.user)).size}</div>
            <p className="text-xs text-muted-foreground">Unique users today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <Info className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.5%</div>
            <p className="text-xs text-muted-foreground">Uptime this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Activity Logs</CardTitle>
          <CardDescription>Real-time system and user activity monitoring</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="User Login">User Login</SelectItem>
                <SelectItem value="Room Assignment">Room Assignment</SelectItem>
                <SelectItem value="System Alert">System Alert</SelectItem>
                <SelectItem value="Outpass Approval">Outpass Approval</SelectItem>
                <SelectItem value="Payment Gateway">Payment Gateway</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-mono text-sm">
                    {log.timestamp}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getLevelIcon(log.level)}
                      <Badge className={getLevelBadgeColor(log.level)}>
                        {log.level}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{log.category}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">
                    {log.user}
                  </TableCell>
                  <TableCell>
                    {log.action}
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <div className="text-sm text-muted-foreground truncate">
                      {log.details}
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {log.ipAddress}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => {
                          setSelectedLog(log);
                          setShowViewDialog(true);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => {
                          setSelectedLog(log);
                          setShowDeleteDialog(true);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View Log Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Log Details</DialogTitle>
          </DialogHeader>
          {selectedLog && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-medium">Timestamp:</span>
                  <p className="text-sm font-mono">{selectedLog.timestamp}</p>
                </div>
                <div>
                  <span className="font-medium">Level:</span>
                  <div className="flex items-center gap-2 mt-1">
                    {getLevelIcon(selectedLog.level)}
                    <Badge className={getLevelBadgeColor(selectedLog.level)}>
                      {selectedLog.level}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-medium">Category:</span>
                  <p className="text-sm">{selectedLog.category}</p>
                </div>
                <div>
                  <span className="font-medium">IP Address:</span>
                  <p className="text-sm font-mono">{selectedLog.ipAddress}</p>
                </div>
              </div>
              <div>
                <span className="font-medium">User:</span>
                <p className="text-sm">{selectedLog.user}</p>
              </div>
              <div>
                <span className="font-medium">Action:</span>
                <p className="text-sm">{selectedLog.action}</p>
              </div>
              <div>
                <span className="font-medium">Details:</span>
                <div className="bg-gray-50 p-3 rounded text-sm">
                  {selectedLog.details}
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
            <DialogTitle>Delete Log Entry</DialogTitle>
          </DialogHeader>
          <p>Are you sure you want to delete this log entry? This action cannot be undone.</p>
          {selectedLog && (
            <div className="bg-red-50 p-3 rounded border border-red-200">
              <p className="font-medium">{selectedLog.action}</p>
              <p className="text-sm text-red-600">{selectedLog.timestamp} • {selectedLog.user}</p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteLog}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
