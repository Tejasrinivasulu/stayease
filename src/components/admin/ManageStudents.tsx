
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Users, Plus, Search, Edit, Trash2, Eye, UserCheck, Building, Download, FileText } from 'lucide-react';
import { exportToPDF, exportToExcel, exportStudentsData } from '@/utils/exportUtils';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface Student {
  id: number;
  name: string;
  rollNumber: string;
  email: string;
  phone: string;
  course: string;
  year: string;
  hostel: string;
  room: string;
  status: 'Active' | 'Inactive';
  joinDate: string;
  messStatus: 'Subscribed' | 'Not Subscribed';
}

const initialStudentsData: Student[] = [
  {
    id: 1,
    name: 'John Smith',
    rollNumber: 'CSE2021001',
    email: 'john.smith@university.edu',
    phone: '+91 9876543210',
    course: 'B.Tech Computer Science',
    year: '3rd Year',
    hostel: 'Block A - Boys',
    room: '301A',
    status: 'Active',
    joinDate: '2021-08-15',
    messStatus: 'Subscribed'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    rollNumber: 'CSE2021002',
    email: 'sarah.johnson@university.edu',
    phone: '+91 9876543211',
    course: 'B.Tech Computer Science',
    year: '3rd Year',
    hostel: 'Block B - Girls',
    room: '302B',
    status: 'Active',
    joinDate: '2021-08-15',
    messStatus: 'Not Subscribed'
  },
  {
    id: 3,
    name: 'Mike Davis',
    rollNumber: 'CSE2021003',
    email: 'mike.davis@university.edu',
    phone: '+91 9876543212',
    course: 'B.Tech Computer Science',
    year: '3rd Year',
    hostel: 'Block A - Boys',
    room: '303A',
    status: 'Inactive',
    joinDate: '2021-08-15',
    messStatus: 'Subscribed'
  }
];

export const ManageStudents = () => {
  const [studentsData, setStudentsData] = useState<Student[]>(initialStudentsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState<Omit<Student, 'id'>>({
    name: '',
    rollNumber: '',
    email: '',
    phone: '',
    course: '',
    year: '',
    hostel: '',
    room: '',
    status: 'Active',
    joinDate: new Date().toISOString().split('T')[0],
    messStatus: 'Not Subscribed'
  });

  const resetForm = () => {
    setFormData({
      name: '',
      rollNumber: '',
      email: '',
      phone: '',
      course: '',
      year: '',
      hostel: '',
      room: '',
      status: 'Active',
      joinDate: new Date().toISOString().split('T')[0],
      messStatus: 'Not Subscribed'
    });
  };

  const handleAddStudent = () => {
    if (!formData.name || !formData.rollNumber || !formData.email) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const newStudent: Student = {
      ...formData,
      id: Math.max(...studentsData.map(s => s.id)) + 1,
    };

    setStudentsData(prev => [...prev, newStudent]);
    setIsAddDialogOpen(false);
    resetForm();
    toast({
      title: "Student Added",
      description: `${formData.name} has been added successfully.`,
    });
  };

  const handleEditStudent = () => {
    if (!selectedStudent) return;

    const updatedStudent: Student = {
      ...selectedStudent,
      ...formData,
    };

    setStudentsData(prev => 
      prev.map(student => 
        student.id === selectedStudent.id ? updatedStudent : student
      )
    );

    setIsEditDialogOpen(false);
    setSelectedStudent(null);
    resetForm();
    toast({
      title: "Student Updated",
      description: `${formData.name} has been updated successfully.`,
    });
  };

  const handleDeleteStudent = () => {
    if (!studentToDelete) return;

    setStudentsData(prev => prev.filter(student => student.id !== studentToDelete.id));
    setIsDeleteDialogOpen(false);
    setStudentToDelete(null);
    toast({
      title: "Student Deleted",
      description: `${studentToDelete.name} has been removed successfully.`,
    });
  };

  const openEditDialog = (student: Student) => {
    setSelectedStudent(student);
    setFormData({
      name: student.name,
      rollNumber: student.rollNumber,
      email: student.email,
      phone: student.phone,
      course: student.course,
      year: student.year,
      hostel: student.hostel,
      room: student.room,
      status: student.status,
      joinDate: student.joinDate,
      messStatus: student.messStatus
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (student: Student) => {
    setStudentToDelete(student);
    setIsDeleteDialogOpen(true);
  };

  const filteredStudents = studentsData.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.hostel.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportStudentsPDF = () => {
    const { data, headers, title } = exportStudentsData();
    exportToPDF(data, headers, 'students_report', title);
    toast({
      title: "PDF Export Complete",
      description: "Students report has been exported to PDF successfully.",
    });
  };

  const exportStudentsExcel = () => {
    const { data, headers, title } = exportStudentsData();
    exportToExcel(data, headers, 'students_report', 'Students');
    toast({
      title: "Excel Export Complete",
      description: "Students report has been exported to Excel successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Manage Students</h1>
          <p className="text-muted-foreground">Add, edit, and manage student accounts</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={exportStudentsPDF} variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button onClick={exportStudentsExcel} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { resetForm(); setIsAddDialogOpen(true); }}>
                <Plus className="h-4 w-4 mr-2" />
                Add New Student
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add New Student</DialogTitle>
                <DialogDescription>
                  Create a new student account and assign to a hostel.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name*</Label>
                    <Input 
                      id="name" 
                      placeholder="John Smith" 
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="rollNumber">Roll Number*</Label>
                    <Input 
                      id="rollNumber" 
                      placeholder="CSE2021001" 
                      value={formData.rollNumber}
                      onChange={(e) => setFormData(prev => ({ ...prev, rollNumber: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email*</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="john.smith@university.edu" 
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input 
                    id="phone" 
                    placeholder="+91 9876543210" 
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="course">Course</Label>
                    <Select value={formData.course} onValueChange={(value) => setFormData(prev => ({ ...prev, course: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select course" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="B.Tech Computer Science">B.Tech Computer Science</SelectItem>
                        <SelectItem value="B.Tech Electronics">B.Tech Electronics</SelectItem>
                        <SelectItem value="B.Tech Mechanical">B.Tech Mechanical</SelectItem>
                        <SelectItem value="M.Tech Computer Science">M.Tech Computer Science</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="year">Year</Label>
                    <Select value={formData.year} onValueChange={(value) => setFormData(prev => ({ ...prev, year: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1st Year">1st Year</SelectItem>
                        <SelectItem value="2nd Year">2nd Year</SelectItem>
                        <SelectItem value="3rd Year">3rd Year</SelectItem>
                        <SelectItem value="4th Year">4th Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="hostel">Assign Hostel</Label>
                    <Select value={formData.hostel} onValueChange={(value) => setFormData(prev => ({ ...prev, hostel: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select hostel block" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Block A - Boys">Block A - Boys</SelectItem>
                        <SelectItem value="Block B - Girls">Block B - Girls</SelectItem>
                        <SelectItem value="Block C - Boys">Block C - Boys</SelectItem>
                        <SelectItem value="Block D - Girls">Block D - Girls</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="room">Room Number</Label>
                    <Input 
                      id="room" 
                      placeholder="301A" 
                      value={formData.room}
                      onChange={(e) => setFormData(prev => ({ ...prev, room: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddStudent}>Create Student</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentsData.length}</div>
            <p className="text-xs text-muted-foreground">5 added this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Students</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {studentsData.filter(s => s.status === 'Active').length}
            </div>
            <p className="text-xs text-muted-foreground text-green-600">
              {Math.round((studentsData.filter(s => s.status === 'Active').length / studentsData.length) * 100)}% active rate
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mess Subscribers</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {studentsData.filter(s => s.messStatus === 'Subscribed').length}
            </div>
            <p className="text-xs text-muted-foreground">Out of {studentsData.length} students</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Room Occupancy</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89%</div>
            <p className="text-xs text-muted-foreground">Average across all hostels</p>
          </CardContent>
        </Card>
      </div>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>Student Directory</CardTitle>
          <CardDescription>View and manage all student accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search students by name, roll number, email, or hostel..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Course & Year</TableHead>
                <TableHead>Hostel & Room</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Mess</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{student.name}</div>
                      <div className="text-sm text-muted-foreground">{student.rollNumber}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="text-sm">{student.course}</div>
                      <div className="text-sm text-muted-foreground">{student.year}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <Badge variant="outline">{student.hostel}</Badge>
                      <div className="text-sm text-muted-foreground mt-1">Room {student.room}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{student.email}</div>
                      <div className="text-muted-foreground">{student.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={student.status === 'Active' ? 'default' : 'secondary'}
                      className={student.status === 'Active' ? 'bg-green-500' : 'bg-gray-500'}
                    >
                      {student.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={student.messStatus === 'Subscribed' ? 'default' : 'outline'}
                      className={student.messStatus === 'Subscribed' ? 'bg-blue-500' : ''}
                    >
                      {student.messStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            title="View Details"
                            onClick={() => setSelectedStudent(student)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px]">
                          <DialogHeader>
                            <DialogTitle>Student Details</DialogTitle>
                            <DialogDescription>
                              View student information
                            </DialogDescription>
                          </DialogHeader>
                          {selectedStudent && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium">Name</label>
                                  <p className="text-sm">{selectedStudent.name}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Roll Number</label>
                                  <p className="text-sm">{selectedStudent.rollNumber}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Email</label>
                                  <p className="text-sm">{selectedStudent.email}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Phone</label>
                                  <p className="text-sm">{selectedStudent.phone}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Course</label>
                                  <p className="text-sm">{selectedStudent.course}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Year</label>
                                  <p className="text-sm">{selectedStudent.year}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Hostel</label>
                                  <p className="text-sm">{selectedStudent.hostel}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Room</label>
                                  <p className="text-sm">{selectedStudent.room}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Join Date</label>
                                  <p className="text-sm">{selectedStudent.joinDate}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Status</label>
                                  <Badge 
                                    variant={selectedStudent.status === 'Active' ? 'default' : 'secondary'}
                                    className={selectedStudent.status === 'Active' ? 'bg-green-500' : 'bg-gray-500'}
                                  >
                                    {selectedStudent.status}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="Edit" 
                        onClick={() => openEditDialog(student)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-red-600" 
                        title="Delete"
                        onClick={() => openDeleteDialog(student)}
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

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Student</DialogTitle>
            <DialogDescription>
              Update student information and settings.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-name">Full Name*</Label>
                <Input 
                  id="edit-name" 
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-rollNumber">Roll Number*</Label>
                <Input 
                  id="edit-rollNumber" 
                  value={formData.rollNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, rollNumber: e.target.value }))}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-email">Email*</Label>
              <Input 
                id="edit-email" 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-phone">Phone Number</Label>
              <Input 
                id="edit-phone" 
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-course">Course</Label>
                <Select value={formData.course} onValueChange={(value) => setFormData(prev => ({ ...prev, course: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="B.Tech Computer Science">B.Tech Computer Science</SelectItem>
                    <SelectItem value="B.Tech Electronics">B.Tech Electronics</SelectItem>
                    <SelectItem value="B.Tech Mechanical">B.Tech Mechanical</SelectItem>
                    <SelectItem value="M.Tech Computer Science">M.Tech Computer Science</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-year">Year</Label>
                <Select value={formData.year} onValueChange={(value) => setFormData(prev => ({ ...prev, year: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1st Year">1st Year</SelectItem>
                    <SelectItem value="2nd Year">2nd Year</SelectItem>
                    <SelectItem value="3rd Year">3rd Year</SelectItem>
                    <SelectItem value="4th Year">4th Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-hostel">Hostel</Label>
                <Select value={formData.hostel} onValueChange={(value) => setFormData(prev => ({ ...prev, hostel: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Block A - Boys">Block A - Boys</SelectItem>
                    <SelectItem value="Block B - Girls">Block B - Girls</SelectItem>
                    <SelectItem value="Block C - Boys">Block C - Boys</SelectItem>
                    <SelectItem value="Block D - Girls">Block D - Girls</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-room">Room Number</Label>
                <Input 
                  id="edit-room" 
                  value={formData.room}
                  onChange={(e) => setFormData(prev => ({ ...prev, room: e.target.value }))}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value as 'Active' | 'Inactive' }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-mess">Mess Status</Label>
                <Select value={formData.messStatus} onValueChange={(value) => setFormData(prev => ({ ...prev, messStatus: value as 'Subscribed' | 'Not Subscribed' }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Subscribed">Subscribed</SelectItem>
                    <SelectItem value="Not Subscribed">Not Subscribed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditStudent}>Update Student</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete {studentToDelete?.name} from the system. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteStudent} className="bg-red-600 hover:bg-red-700">
              Delete Student
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
