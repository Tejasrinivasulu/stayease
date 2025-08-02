
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Home, MessageSquare, ClipboardCheck, DoorOpen, UtensilsCrossed } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export const WardenDashboardOverview = () => {
  const summaryData = [
    {
      title: "Total Students",
      value: "248",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Occupied Rooms",
      value: "86/100",
      icon: Home,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Mess Subscribers",
      value: "195",
      icon: UtensilsCrossed,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    },
    {
      title: "Open Complaints",
      value: "12",
      icon: MessageSquare,
      color: "text-red-600",
      bgColor: "bg-red-100"
    },
    {
      title: "Pending Outpasses",
      value: "8",
      icon: DoorOpen,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Present Today",
      value: "92%",
      icon: ClipboardCheck,
      color: "text-teal-600",
      bgColor: "bg-teal-100"
    }
  ];

  const attendanceData = [
    { name: 'Mon', present: 228, absent: 20 },
    { name: 'Tue', present: 235, absent: 13 },
    { name: 'Wed', present: 242, absent: 6 },
    { name: 'Thu', present: 238, absent: 10 },
    { name: 'Fri', present: 245, absent: 3 },
    { name: 'Sat', present: 240, absent: 8 },
    { name: 'Sun', present: 228, absent: 20 }
  ];

  const complaintData = [
    { name: 'Room Issues', value: 45, color: '#8884d8' },
    { name: 'Mess Issues', value: 25, color: '#82ca9d' },
    { name: 'Maintenance', value: 20, color: '#ffc658' },
    { name: 'Others', value: 10, color: '#ff7300' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Warden Dashboard</h1>
        <p className="text-muted-foreground">Overview of hostel operations and student management</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {summaryData.map((item, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
              <div className={`p-2 rounded-full ${item.bgColor}`}>
                <item.icon className={`h-4 w-4 ${item.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Attendance</CardTitle>
            <CardDescription>Student attendance over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="present" fill="#10b981" name="Present" />
                <Bar dataKey="absent" fill="#ef4444" name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Complaint Categories</CardTitle>
            <CardDescription>Distribution of complaint types</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={complaintData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {complaintData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
