
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ClipboardCheck, Search, Calendar, Users, UserCheck, UserX, Download } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

const initialAttendanceData = [
  {
    id: 1,
    name: 'John Smith',
    room: '301A',
    rollNumber: 'CSE2021001',
    status: 'Present',
    checkInTime: '09:30 PM',
    lastSeen: '10:15 PM'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    room: '302B',
    rollNumber: 'CSE2021002',
    status: 'Absent',
    checkInTime: '-',
    lastSeen: 'Yesterday 11:30 PM'
  },
  {
    id: 3,
    name: 'Mike Davis',
    room: '303A',
    rollNumber: 'CSE2021003',
    status: 'Present',
    checkInTime: '08:45 PM',
    lastSeen: '09:20 PM'
  },
  {
    id: 4,
    name: 'Emma Wilson',
    room: '304B',
    rollNumber: 'CSE2021004',
    status: 'Present',
    checkInTime: '09:15 PM',
    lastSeen: '09:45 PM'
  }
];

export const AttendanceManagement = () => {
  const { toast } = useToast();
  const [attendanceData, setAttendanceData] = useState(initialAttendanceData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const filteredAttendance = attendanceData.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.room.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const presentCount = attendanceData.filter(s => s.status === 'Present').length;
  const absentCount = attendanceData.filter(s => s.status === 'Absent').length;

  const toggleAttendance = (studentId: number) => {
    setAttendanceData(prevData =>
      prevData.map(student => {
        if (student.id === studentId) {
          const newStatus = student.status === 'Present' ? 'Absent' : 'Present';
          const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          
          return {
            ...student,
            status: newStatus,
            checkInTime: newStatus === 'Present' ? currentTime : '-',
            lastSeen: newStatus === 'Present' ? currentTime : student.lastSeen
          };
        }
        return student;
      })
    );

    toast({
      title: "Attendance Updated",
      description: "Student attendance status has been updated successfully.",
    });
  };

  const markAllPresent = () => {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setAttendanceData(prevData =>
      prevData.map(student => ({
        ...student,
        status: 'Present',
        checkInTime: currentTime,
        lastSeen: currentTime
      }))
    );

    toast({
      title: "All Students Marked Present",
      description: "All students have been marked as present for today.",
    });
  };

  const exportAttendance = () => {
    const csvContent = [
      ['Name', 'Roll Number', 'Room', 'Status', 'Check-in Time', 'Last Seen'],
      ...attendanceData.map(student => [
        student.name,
        student.rollNumber,
        student.room,
        student.status,
        student.checkInTime,
        student.lastSeen
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendance-${selectedDate}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);

    toast({
      title: "Attendance Exported",
      description: "Attendance report has been downloaded successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Attendance Management</h1>
        <p className="text-muted-foreground">Track and manage student attendance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{attendanceData.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present Today</CardTitle>
            <UserCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{presentCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent Today</CardTitle>
            <UserX className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{absentCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {Math.round((presentCount / attendanceData.length) * 100)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5" />
            Daily Attendance
          </CardTitle>
          <CardDescription>Track student check-ins and attendance status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-auto"
              />
            </div>
            <div className="flex items-center gap-2 flex-1">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
            <Button onClick={markAllPresent}>Mark All Present</Button>
            <Button variant="outline" onClick={exportAttendance}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Check-in Time</TableHead>
                <TableHead>Last Seen</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAttendance.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{student.name}</div>
                      <div className="text-sm text-muted-foreground">{student.rollNumber}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{student.room}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={student.status === 'Present' ? 'default' : 'destructive'}
                      className={student.status === 'Present' ? 'bg-green-500' : 'bg-red-500'}
                    >
                      {student.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{student.checkInTime}</TableCell>
                  <TableCell>{student.lastSeen}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={student.status === 'Present'}
                        onCheckedChange={() => toggleAttendance(student.id)}
                      />
                      <span className="text-sm text-muted-foreground">
                        {student.status === 'Present' ? 'Present' : 'Absent'}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
