
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { UserCheck, Search, Users, GraduationCap, Phone, Mail, Edit, Trash2, UserPlus } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const initialStudentsData = [
  {
    id: 1,
    name: 'John Smith',
    rollNumber: 'CSE2021001',
    room: '301A',
    course: 'Computer Science',
    year: '3rd Year',
    phone: '+91 9876543210',
    email: 'john.smith@college.edu',
    parentPhone: '+91 9876543220',
    address: '123 Main St, New York, NY',
    bloodGroup: 'O+',
    emergencyContact: '+91 9876543230',
    messSubscription: 'Full Board',
    status: 'Active',
    admissionDate: '2021-08-15',
    avatar: null
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    rollNumber: 'CSE2021002',
    room: '302B',
    course: 'Computer Science',
    year: '3rd Year',
    phone: '+91 9876543211',
    email: 'sarah.johnson@college.edu',
    parentPhone: '+91 9876543221',
    address: '456 Oak Ave, Boston, MA',
    bloodGroup: 'A+',
    emergencyContact: '+91 9876543231',
    messSubscription: 'Lunch Only',
    status: 'Active',
    admissionDate: '2021-08-15',
    avatar: null
  },
  {
    id: 3,
    name: 'Mike Davis',
    rollNumber: 'CSE2021003',
    room: '303A',
    course: 'Computer Science',
    year: '3rd Year',
    phone: '+91 9876543212',
    email: 'mike.davis@college.edu',
    parentPhone: '+91 9876543222',
    address: '789 Pine St, Chicago, IL',
    bloodGroup: 'B+',
    emergencyContact: '+91 9876543232',
    messSubscription: 'Breakfast + Dinner',
    status: 'Active',
    admissionDate: '2021-08-15',
    avatar: null
  }
];

export const StudentProfiles = () => {
  const { toast } = useToast();
  const [studentsData, setStudentsData] = useState(initialStudentsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editForm, setEditForm] = useState<any>({});

  const filteredStudents = studentsData.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.room.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = courseFilter === 'all' || student.course === courseFilter;
    const matchesYear = yearFilter === 'all' || student.year === yearFilter;
    return matchesSearch && matchesCourse && matchesYear;
  });

  const totalStudents = studentsData.length;
  const activeStudents = studentsData.filter(s => s.status === 'Active').length;
  const courses = [...new Set(studentsData.map(s => s.course))];
  const years = [...new Set(studentsData.map(s => s.year))];

  const openStudentProfile = (student: any) => {
    setSelectedStudent(student);
    setEditForm(student);
    setIsEditMode(false);
    setIsDialogOpen(true);
  };

  const handleEditStudent = () => {
    setIsEditMode(true);
  };

  const handleSaveEdit = () => {
    setStudentsData(prevData =>
      prevData.map(student => {
        if (student.id === selectedStudent.id) {
          return { ...editForm };
        }
        return student;
      })
    );

    toast({
      title: "Profile Updated",
      description: "Student profile has been updated successfully.",
    });

    setIsEditMode(false);
    setSelectedStudent(editForm);
  };

  const handleDeleteStudent = (id: number) => {
    setStudentsData(prevData => prevData.filter(student => student.id !== id));

    toast({
      title: "Student Removed",
      description: "Student has been removed from the system.",
      variant: "destructive"
    });

    setIsDialogOpen(false);
  };

  const handleStatusToggle = (id: number) => {
    setStudentsData(prevData =>
      prevData.map(student => {
        if (student.id === id) {
          const newStatus = student.status === 'Active' ? 'Inactive' : 'Active';
          return { ...student, status: newStatus };
        }
        return student;
      })
    );

    toast({
      title: "Status Updated",
      description: "Student status has been updated.",
    });
  };

  const exportStudentData = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Name,Roll Number,Room,Course,Year,Phone,Email,Status\n" +
      studentsData.map(s => 
        `${s.name},${s.rollNumber},${s.room},${s.course},${s.year},${s.phone},${s.email},${s.status}`
      ).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "student_profiles.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Export Complete",
      description: "Student data has been exported successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Student Profiles</h1>
          <p className="text-muted-foreground">View and manage student information</p>
        </div>
        <Button onClick={exportStudentData}>
          Export Data
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Students</CardTitle>
            <UserCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeStudents}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses</CardTitle>
            <GraduationCap className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{courses.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Academic Years</CardTitle>
            <GraduationCap className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{years.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Student Directory */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserCheck className="h-5 w-5" />
            Student Directory
          </CardTitle>
          <CardDescription>Browse and manage student profiles</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 flex-1">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
            <Select value={courseFilter} onValueChange={setCourseFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by course" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                {courses.map(course => (
                  <SelectItem key={course} value={course}>{course}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map(year => (
                  <SelectItem key={year} value={year}>{year}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Roll Number</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={student.avatar || ''} />
                        <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{student.name}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{student.rollNumber}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{student.room}</Badge>
                  </TableCell>
                  <TableCell>{student.course}</TableCell>
                  <TableCell>{student.year}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-3 w-3" />
                      <span>{student.phone}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={student.status === 'Active' ? "default" : "secondary"}
                      className={student.status === 'Active' ? "bg-green-500" : "bg-gray-500"}
                    >
                      {student.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => openStudentProfile(student)}
                      >
                        View Profile
                      </Button>
                      <Button 
                        size="sm" 
                        variant={student.status === 'Active' ? "destructive" : "default"}
                        onClick={() => handleStatusToggle(student.id)}
                      >
                        {student.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Student Profile Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>Student Profile</span>
              <div className="flex gap-2">
                {!isEditMode ? (
                  <Button size="sm" onClick={handleEditStudent}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                ) : (
                  <>
                    <Button size="sm" onClick={handleSaveEdit}>
                      Save Changes
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setIsEditMode(false)}>
                      Cancel
                    </Button>
                  </>
                )}
                <Button 
                  size="sm" 
                  variant="destructive"
                  onClick={() => handleDeleteStudent(selectedStudent?.id)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            </DialogTitle>
            <DialogDescription>
              {isEditMode ? 'Edit student information' : 'Complete information about the student'}
            </DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={selectedStudent.avatar || ''} />
                  <AvatarFallback className="text-lg">
                    {selectedStudent.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  {isEditMode ? (
                    <Input
                      value={editForm.name}
                      onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                      className="text-xl font-semibold mb-2"
                    />
                  ) : (
                    <h3 className="text-xl font-semibold">{selectedStudent.name}</h3>
                  )}
                  <p className="text-muted-foreground">{selectedStudent.rollNumber}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Course</Label>
                  {isEditMode ? (
                    <Input
                      value={editForm.course}
                      onChange={(e) => setEditForm({...editForm, course: e.target.value})}
                    />
                  ) : (
                    <p>{selectedStudent.course}</p>
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium">Academic Year</Label>
                  {isEditMode ? (
                    <Input
                      value={editForm.year}
                      onChange={(e) => setEditForm({...editForm, year: e.target.value})}
                    />
                  ) : (
                    <p>{selectedStudent.year}</p>
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium">Room Number</Label>
                  {isEditMode ? (
                    <Input
                      value={editForm.room}
                      onChange={(e) => setEditForm({...editForm, room: e.target.value})}
                    />
                  ) : (
                    <p>{selectedStudent.room}</p>
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium">Admission Date</Label>
                  {isEditMode ? (
                    <Input
                      type="date"
                      value={editForm.admissionDate}
                      onChange={(e) => setEditForm({...editForm, admissionDate: e.target.value})}
                    />
                  ) : (
                    <p>{selectedStudent.admissionDate}</p>
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium">Blood Group</Label>
                  {isEditMode ? (
                    <Input
                      value={editForm.bloodGroup}
                      onChange={(e) => setEditForm({...editForm, bloodGroup: e.target.value})}
                    />
                  ) : (
                    <p>{selectedStudent.bloodGroup}</p>
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium">Mess Subscription</Label>
                  {isEditMode ? (
                    <Select value={editForm.messSubscription} onValueChange={(value) => setEditForm({...editForm, messSubscription: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Full Board">Full Board</SelectItem>
                        <SelectItem value="Lunch Only">Lunch Only</SelectItem>
                        <SelectItem value="Breakfast + Dinner">Breakfast + Dinner</SelectItem>
                        <SelectItem value="No Subscription">No Subscription</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p>{selectedStudent.messSubscription}</p>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Contact Information</h4>
                <div className="grid grid-cols-1 gap-3">
                  {['phone', 'email', 'parentPhone', 'emergencyContact'].map((field) => (
                    <div key={field} className="flex items-center gap-2">
                      {field.includes('phone') || field.includes('Phone') ? 
                        <Phone className="h-4 w-4 text-muted-foreground" /> : 
                        <Mail className="h-4 w-4 text-muted-foreground" />
                      }
                      <span className="text-sm font-medium w-24 capitalize">
                        {field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                      </span>
                      {isEditMode ? (
                        <Input
                          value={editForm[field]}
                          onChange={(e) => setEditForm({...editForm, [field]: e.target.value})}
                          className="flex-1"
                        />
                      ) : (
                        <span>{selectedStudent[field]}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Address</Label>
                {isEditMode ? (
                  <Textarea
                    value={editForm.address}
                    onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                    rows={3}
                    className="mt-1"
                  />
                ) : (
                  <p className="mt-1 p-3 bg-muted rounded-md">{selectedStudent.address}</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
