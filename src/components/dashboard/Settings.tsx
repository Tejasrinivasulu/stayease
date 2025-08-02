
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { User, Shield, Bell, Save, Download, Eye, EyeOff, Check, Mail, Phone, BookOpen, Home, Camera, Edit, Upload, LogOut } from 'lucide-react';

export const Settings: React.FC = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  
  // Form states
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Student data state
  const [studentData, setStudentData] = useState({
    name: 'John Doe',
    email: 'john.doe@university.edu',
    phone: '+91 98765 43210',
    course: 'B.Tech Computer Science',
    year: '3rd Year',
    rollNumber: 'CSE2021001',
    hostel: 'V-Hostel',
    room: '301B',
    address: '123 Main Street, City, State 12345',
    emergencyContact: '+91 98765 43211',
    bloodGroup: 'O+',
    dateOfBirth: '2002-05-15'
  });

  // Password state
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  // Notification preferences
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    sms: false,
    announcements: true,
    payments: true,
    complaints: false
  });

  // Privacy settings
  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    contactInfoVisible: false,
    roomInfoVisible: true
  });

  // Handle logout
  const handleLogout = () => {
    // Clear any stored user data
    localStorage.removeItem('userRole');
    localStorage.removeItem('userSession');
    
    toast({
      title: "👋 Logged Out",
      description: "You have been successfully logged out",
    });
    
    // Redirect to landing page
    navigate('/');
  };

  // Form validation
  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!studentData.name.trim()) errors.name = 'Name is required';
    if (!studentData.email.includes('@')) errors.email = 'Valid email is required';
    if (!studentData.phone.trim()) errors.phone = 'Phone number is required';
    if (!studentData.emergencyContact.trim()) errors.emergencyContact = 'Emergency contact is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Password validation
  const validatePassword = () => {
    if (!passwords.current) {
      toast({
        title: "❌ Current Password Required",
        description: "Please enter your current password",
        variant: "destructive",
      });
      return false;
    }
    if (passwords.new.length < 8) {
      toast({
        title: "❌ Password Too Short",
        description: "New password must be at least 8 characters",
        variant: "destructive",
      });
      return false;
    }
    if (passwords.new !== passwords.confirm) {
      toast({
        title: "❌ Passwords Don't Match",
        description: "New password and confirmation don't match",
        variant: "destructive",
      });
      return false;
    }
    return true;
  };

  // Handle profile update
  const handleProfileUpdate = async () => {
    if (!validateForm()) return;
    
    setIsSaving(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsEditing(false);
      toast({
        title: "✅ Profile Updated",
        description: "Your profile has been successfully updated",
      });
    } catch (error) {
      toast({
        title: "❌ Update Failed",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Handle password change
  const handlePasswordChange = async () => {
    if (!validatePassword()) return;
    
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setPasswords({ current: '', new: '', confirm: '' });
      toast({
        title: "🔒 Password Updated",
        description: "Your password has been changed successfully",
      });
    } catch (error) {
      toast({
        title: "❌ Password Change Failed",
        description: "Failed to change password. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Handle notification toggle
  const handleNotificationToggle = (type: keyof typeof notifications, value: boolean) => {
    setNotifications(prev => ({ ...prev, [type]: value }));
    toast({
      title: "🔔 Notification Updated",
      description: `${type.charAt(0).toUpperCase() + type.slice(1)} notifications ${value ? 'enabled' : 'disabled'}`,
    });
  };

  // Handle privacy toggle
  const handlePrivacyToggle = (type: keyof typeof privacy, value: boolean) => {
    setPrivacy(prev => ({ ...prev, [type]: value }));
    toast({
      title: "🔒 Privacy Updated",
      description: `${type.replace(/([A-Z])/g, ' $1').toLowerCase()} setting updated`,
    });
  };

  // Handle data export
  const handleDataExport = () => {
    const data = {
      profile: studentData,
      notifications,
      privacy,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    toast({
      title: "📥 Data Exported",
      description: "Your data has been downloaded successfully",
    });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
            <p className="text-blue-100">Manage your profile and preferences</p>
          </div>
          <Badge className="bg-green-500 text-white">
            <Check className="w-4 h-4 mr-1" />
            Verified
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Section */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Profile Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Photo */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="relative">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback className="text-xl bg-blue-500 text-white">
                      {studentData.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <Button size="icon" variant="outline" className="absolute -bottom-1 -right-1 rounded-full">
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{studentData.name}</h3>
                  <p className="text-gray-600">{studentData.course}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline">{studentData.hostel}</Badge>
                    <Badge variant="outline">Room {studentData.room}</Badge>
                  </div>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
                  <Input
                    value={studentData.name}
                    onChange={(e) => setStudentData({...studentData, name: e.target.value})}
                    disabled={!isEditing}
                    className={formErrors.name ? 'border-red-500' : ''}
                  />
                  {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
                  <Input
                    value={studentData.email}
                    onChange={(e) => setStudentData({...studentData, email: e.target.value})}
                    disabled={!isEditing}
                    className={formErrors.email ? 'border-red-500' : ''}
                  />
                  {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Phone</label>
                  <Input
                    value={studentData.phone}
                    onChange={(e) => setStudentData({...studentData, phone: e.target.value})}
                    disabled={!isEditing}
                    className={formErrors.phone ? 'border-red-500' : ''}
                  />
                  {formErrors.phone && <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Emergency Contact</label>
                  <Input
                    value={studentData.emergencyContact}
                    onChange={(e) => setStudentData({...studentData, emergencyContact: e.target.value})}
                    disabled={!isEditing}
                    className={formErrors.emergencyContact ? 'border-red-500' : ''}
                  />
                  {formErrors.emergencyContact && <p className="text-red-500 text-xs mt-1">{formErrors.emergencyContact}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Blood Group</label>
                  <Select value={studentData.bloodGroup} disabled={!isEditing}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A-">A-</SelectItem>
                      <SelectItem value="B+">B+</SelectItem>
                      <SelectItem value="B-">B-</SelectItem>
                      <SelectItem value="O+">O+</SelectItem>
                      <SelectItem value="O-">O-</SelectItem>
                      <SelectItem value="AB+">AB+</SelectItem>
                      <SelectItem value="AB-">AB-</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Date of Birth</label>
                  <Input
                    type="date"
                    value={studentData.dateOfBirth}
                    onChange={(e) => setStudentData({...studentData, dateOfBirth: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                {!isEditing ? (
                  <Button onClick={() => setIsEditing(true)} className="bg-blue-600 hover:bg-blue-700">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                ) : (
                  <>
                    <Button 
                      onClick={handleProfileUpdate} 
                      disabled={isSaving}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      {isSaving ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      ) : (
                        <Save className="w-4 h-4 mr-2" />
                      )}
                      {isSaving ? 'Saving...' : 'Save Changes'}
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Security Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Current Password</label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter current password"
                      value={passwords.current}
                      onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">New Password</label>
                    <Input
                      type="password"
                      placeholder="Enter new password"
                      value={passwords.new}
                      onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Confirm Password</label>
                    <Input
                      type="password"
                      placeholder="Confirm new password"
                      value={passwords.confirm}
                      onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={handlePasswordChange}
                disabled={!passwords.current || !passwords.new || !passwords.confirm || isSaving}
                className="bg-red-600 hover:bg-red-700"
              >
                {isSaving ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                ) : (
                  <Shield className="w-4 h-4 mr-2" />
                )}
                Change Password
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <label className="text-sm font-medium capitalize">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </label>
                  <Switch
                    checked={value}
                    onCheckedChange={(checked) => handleNotificationToggle(key as keyof typeof notifications, checked)}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Privacy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(privacy).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <label className="text-sm font-medium">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^\w/, c => c.toUpperCase())}
                  </label>
                  <Switch
                    checked={value}
                    onCheckedChange={(checked) => handlePrivacyToggle(key as keyof typeof privacy, checked)}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Data Management */}
          <Card>
            <CardHeader>
              <CardTitle>Data Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                onClick={handleDataExport}
                variant="outline" 
                className="w-full"
              >
                <Download className="w-4 h-4 mr-2" />
                Export My Data
              </Button>
              
              <Button 
                onClick={handleLogout}
                variant="destructive" 
                className="w-full"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
