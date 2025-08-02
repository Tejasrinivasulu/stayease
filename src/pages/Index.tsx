import React, { useState } from 'react';
import { Menu, X, Home, Users, Settings, MessageSquare, Calendar, CreditCard, Check, ArrowRight, Mail, MapPin, Phone, Building2, Facebook, Twitter, Linkedin, Star, Clock, FileText, BarChart3, Shield, UserCheck, Bell, Download, Zap, Award, Globe, HeartHandshake, Smartphone, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [signInType, setSignInType] = useState<'student' | 'warden' | 'admin'>('student');
  const [showDetailedFeatures, setShowDetailedFeatures] = useState(false);
  const [showStudentFeatures, setShowStudentFeatures] = useState(false);
  const [showWardenFeatures, setShowWardenFeatures] = useState(false);
  const [showAdminFeatures, setShowAdminFeatures] = useState(false);
  const [showSignupDialog, setShowSignupDialog] = useState(false);
  const [showSignInDialog, setShowSignInDialog] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSignInLoading, setIsSignInLoading] = useState(false);
  const [isSignUpLoading, setIsSignUpLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  
  // Form states
  const [signInForm, setSignInForm] = useState({
    email: '',
    password: ''
  });
  
  const [signUpForm, setSignUpForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    studentId: '',
    rollNumber: '',
    course: '',
    year: '',
    gender: '',
    dateOfBirth: '',
    address: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    password: '',
    confirmPassword: ''
  });
  
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  const { toast } = useToast();
  const navigate = useNavigate();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const validatePassword = (password: string) => {
    return password.length >= 8 && /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password);
  };

  const validateSignInForm = () => {
    const errors: Record<string, string> = {};
    
    if (!signInForm.email) {
      errors.email = 'Email is required';
    } else if (!validateEmail(signInForm.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!signInForm.password) {
      errors.password = 'Password is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateSignUpForm = () => {
    const errors: Record<string, string> = {};
    
    if (!signUpForm.firstName.trim()) errors.firstName = 'First name is required';
    if (!signUpForm.lastName.trim()) errors.lastName = 'Last name is required';
    
    if (!signUpForm.email) {
      errors.email = 'Email is required';
    } else if (!validateEmail(signUpForm.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!signUpForm.phone) {
      errors.phone = 'Phone number is required';
    } else if (!validatePhone(signUpForm.phone)) {
      errors.phone = 'Please enter a valid phone number';
    }
    
    if (!signUpForm.studentId.trim()) errors.studentId = 'Student ID is required';
    if (!signUpForm.rollNumber.trim()) errors.rollNumber = 'Roll number is required';
    if (!signUpForm.course.trim()) errors.course = 'Course is required';
    if (!signUpForm.year) errors.year = 'Academic year is required';
    if (!signUpForm.gender) errors.gender = 'Gender is required';
    if (!signUpForm.dateOfBirth) errors.dateOfBirth = 'Date of birth is required';
    if (!signUpForm.address.trim()) errors.address = 'Address is required';
    if (!signUpForm.emergencyContactName.trim()) errors.emergencyContactName = 'Emergency contact name is required';
    if (!signUpForm.emergencyContactPhone.trim()) errors.emergencyContactPhone = 'Emergency contact phone is required';
    
    if (!signUpForm.password) {
      errors.password = 'Password is required';
    } else if (!validatePassword(signUpForm.password)) {
      errors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number';
    }
    
    if (!signUpForm.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (signUpForm.password !== signUpForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    if (!agreeToTerms) {
      errors.terms = 'You must agree to the Terms of Service and Privacy Policy';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateSignInForm()) return;
    
    setIsSignInLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Store user session
      localStorage.setItem('userRole', signInType);
      localStorage.setItem('userSession', JSON.stringify({
        email: signInForm.email,
        role: signInType,
        loginTime: new Date().toISOString()
      }));
      
      if (rememberMe) {
        localStorage.setItem('rememberUser', 'true');
      }
      
      toast({
        title: "✅ Sign In Successful!",
        description: `Welcome back, ${signInType}! Redirecting to your dashboard...`,
      });
      
      setShowSignInDialog(false);
      
      // Redirect based on user type
      setTimeout(() => {
        if (signInType === 'student') {
          navigate('/dashboard');
        } else if (signInType === 'admin') {
          navigate('/admin');
        } else if (signInType === 'warden') {
          navigate('/warden');
        }
      }, 1000);
      
    } catch (error) {
      toast({
        title: "❌ Sign In Failed",
        description: "Invalid credentials. Please check your email and password.",
        variant: "destructive"
      });
    } finally {
      setIsSignInLoading(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateSignUpForm()) return;
    
    setIsSignUpLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      toast({
        title: "🎉 Account Created Successfully!",
        description: "Your student account has been created. Please sign in to continue.",
      });
      
      setShowSignupDialog(false);
      setSignUpForm({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        studentId: '',
        rollNumber: '',
        course: '',
        year: '',
        gender: '',
        dateOfBirth: '',
        address: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        password: '',
        confirmPassword: ''
      });
      
      // Auto-fill sign in form with registered email
      setSignInForm(prev => ({ ...prev, email: signUpForm.email }));
      setShowSignInDialog(true);
      
    } catch (error) {
      toast({
        title: "❌ Registration Failed",
        description: "An error occurred during registration. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSignUpLoading(false);
    }
  };

  const handleForgotPassword = () => {
    toast({
      title: "📧 Password Reset",
      description: "Password reset instructions have been sent to your email.",
    });
  };

  const roles = [
    {
      title: "Student",
      icon: "👨‍🎓",
      features: ["Room booking", "Outpass requests", "Mess & complaints tracking", "View announcements"],
      onClick: () => setShowStudentFeatures(true)
    },
    {
      title: "Warden",
      icon: "🧑‍🏫", 
      features: ["Mark attendance", "Approve requests", "Handle student issues", "Send announcements"],
      onClick: () => setShowWardenFeatures(true)
    },
    {
      title: "Admin",
      icon: "👩‍💼",
      features: ["Hostel analytics", "Manage wardens", "Export reports", "System configuration"],
      onClick: () => setShowAdminFeatures(true)
    }
  ];

  const studentDashboardFeatures = [
    {
      icon: Home,
      title: "Smart Room Booking",
      description: "Interactive floor plans with real-time availability, AC/Non-AC filters, and instant booking confirmation"
    },
    {
      icon: ArrowRight,
      title: "Digital Outpass System",
      description: "Submit requests with destination details, track approval status, and get QR codes for seamless entry/exit"
    },
    {
      icon: CreditCard,
      title: "Mess Management",
      description: "Choose meal plans, make digital payments, view daily menus, and download receipts instantly"
    },
    {
      icon: MessageSquare,
      title: "Complaint Portal",
      description: "Report room/mess issues with photo attachments, track resolution status, and rate services"
    },
    {
      icon: Calendar,
      title: "Attendance Tracker",
      description: "View daily attendance records, monthly summaries, and receive notifications for low attendance"
    },
    {
      icon: Bell,
      title: "Live Announcements",
      description: "Get real-time notifications from wardens, view notice board, and never miss important updates"
    }
  ];

  const wardenDashboardFeatures = [
    {
      icon: UserCheck,
      title: "Attendance Management",
      description: "Mark student attendance with QR scanner, bulk updates, and generate attendance reports"
    },
    {
      icon: FileText,
      title: "Request Approvals",
      description: "Review outpass requests, room change applications, and provide instant approvals/rejections"
    },
    {
      icon: MessageSquare,
      title: "Issue Resolution",
      description: "Handle student complaints, assign maintenance tasks, and track resolution progress"
    },
    {
      icon: Bell,
      title: "Communication Hub",
      description: "Send announcements to students, schedule notifications, and manage notice board"
    },
    {
      icon: BarChart3,
      title: "Floor Analytics",
      description: "Monitor room occupancy, track student activities, and generate floor-wise reports"
    },
    {
      icon: Shield,
      title: "Security Oversight",
      description: "Monitor entry/exit logs, verify outpass QR codes, and maintain security records"
    }
  ];

  const adminDashboardFeatures = [
    {
      icon: BarChart3,
      title: "Comprehensive Analytics",
      description: "View hostel-wide statistics, occupancy trends, revenue reports, and performance metrics"
    },
    {
      icon: Users,
      title: "Staff Management",
      description: "Manage warden accounts, assign floor responsibilities, and track staff performance"
    },
    {
      icon: Download,
      title: "Advanced Reporting",
      description: "Export detailed reports, financial summaries, and compliance documents in multiple formats"
    },
    {
      icon: Settings,
      title: "System Configuration",
      description: "Configure hostel settings, manage room types, set pricing, and customize system features"
    },
    {
      icon: Shield,
      title: "Security Management",
      description: "Monitor system access, manage user permissions, and maintain audit logs"
    },
    {
      icon: Building2,
      title: "Multi-Hostel Control",
      description: "Manage multiple hostels, compare performance, and centralize administrative tasks"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white backdrop-blur-sm border-b shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-indigo-600">
                StayEase
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-indigo-600 transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-indigo-600 transition-colors">About Us</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-indigo-600 transition-colors">How It Works</a>
              <a href="#benefits" className="text-gray-700 hover:text-indigo-600 transition-colors">Benefits</a>
              <a href="#contact" className="text-gray-700 hover:text-indigo-600 transition-colors">Contact</a>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Dialog open={showSignupDialog} onOpenChange={setShowSignupDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-indigo-200 text-indigo-600 hover:bg-indigo-50">Sign Up</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-2xl text-indigo-900 flex items-center gap-2">
                      <UserCheck className="w-6 h-6" />
                      Student Registration
                    </DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSignupSubmit} className="space-y-6 py-4">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Personal Information</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="first-name" className="text-sm font-medium">First Name *</Label>
                          <Input 
                            id="first-name" 
                            placeholder="Enter first name" 
                            value={signUpForm.firstName}
                            onChange={(e) => setSignUpForm(prev => ({ ...prev, firstName: e.target.value }))}
                            className={formErrors.firstName ? "border-red-500" : ""}
                          />
                          {formErrors.firstName && <p className="text-red-500 text-xs">{formErrors.firstName}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="last-name" className="text-sm font-medium">Last Name *</Label>
                          <Input 
                            id="last-name" 
                            placeholder="Enter last name" 
                            value={signUpForm.lastName}
                            onChange={(e) => setSignUpForm(prev => ({ ...prev, lastName: e.target.value }))}
                            className={formErrors.lastName ? "border-red-500" : ""}
                          />
                          {formErrors.lastName && <p className="text-red-500 text-xs">{formErrors.lastName}</p>}
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm font-medium">Email Address *</Label>
                          <Input 
                            id="email" 
                            type="email" 
                            placeholder="Enter your email" 
                            value={signUpForm.email}
                            onChange={(e) => setSignUpForm(prev => ({ ...prev, email: e.target.value }))}
                            className={formErrors.email ? "border-red-500" : ""}
                          />
                          {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-sm font-medium">Phone Number *</Label>
                          <Input 
                            id="phone" 
                            type="tel" 
                            placeholder="Enter phone number" 
                            value={signUpForm.phone}
                            onChange={(e) => setSignUpForm(prev => ({ ...prev, phone: e.target.value }))}
                            className={formErrors.phone ? "border-red-500" : ""}
                          />
                          {formErrors.phone && <p className="text-red-500 text-xs">{formErrors.phone}</p>}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="gender" className="text-sm font-medium">Gender *</Label>
                          <Select value={signUpForm.gender} onValueChange={(value) => setSignUpForm(prev => ({ ...prev, gender: value }))}>
                            <SelectTrigger className={formErrors.gender ? "border-red-500" : ""}>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          {formErrors.gender && <p className="text-red-500 text-xs">{formErrors.gender}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="date-of-birth" className="text-sm font-medium">Date of Birth *</Label>
                          <Input 
                            id="date-of-birth" 
                            type="date" 
                            value={signUpForm.dateOfBirth}
                            onChange={(e) => setSignUpForm(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                            className={formErrors.dateOfBirth ? "border-red-500" : ""}
                          />
                          {formErrors.dateOfBirth && <p className="text-red-500 text-xs">{formErrors.dateOfBirth}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Academic Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Academic Information</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="student-id" className="text-sm font-medium">Student ID *</Label>
                          <Input 
                            id="student-id" 
                            placeholder="Enter student ID" 
                            value={signUpForm.studentId}
                            onChange={(e) => setSignUpForm(prev => ({ ...prev, studentId: e.target.value }))}
                            className={formErrors.studentId ? "border-red-500" : ""}
                          />
                          {formErrors.studentId && <p className="text-red-500 text-xs">{formErrors.studentId}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="roll-number" className="text-sm font-medium">Roll Number *</Label>
                          <Input 
                            id="roll-number" 
                            placeholder="Enter roll number" 
                            value={signUpForm.rollNumber}
                            onChange={(e) => setSignUpForm(prev => ({ ...prev, rollNumber: e.target.value }))}
                            className={formErrors.rollNumber ? "border-red-500" : ""}
                          />
                          {formErrors.rollNumber && <p className="text-red-500 text-xs">{formErrors.rollNumber}</p>}
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="course" className="text-sm font-medium">Course/Program *</Label>
                          <Input 
                            id="course" 
                            placeholder="e.g., B.Tech CSE" 
                            value={signUpForm.course}
                            onChange={(e) => setSignUpForm(prev => ({ ...prev, course: e.target.value }))}
                            className={formErrors.course ? "border-red-500" : ""}
                          />
                          {formErrors.course && <p className="text-red-500 text-xs">{formErrors.course}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="year" className="text-sm font-medium">Academic Year *</Label>
                          <Select value={signUpForm.year} onValueChange={(value) => setSignUpForm(prev => ({ ...prev, year: value }))}>
                            <SelectTrigger className={formErrors.year ? "border-red-500" : ""}>
                              <SelectValue placeholder="Select year" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">1st Year</SelectItem>
                              <SelectItem value="2">2nd Year</SelectItem>
                              <SelectItem value="3">3rd Year</SelectItem>
                              <SelectItem value="4">4th Year</SelectItem>
                              <SelectItem value="pg">Post Graduate</SelectItem>
                            </SelectContent>
                          </Select>
                          {formErrors.year && <p className="text-red-500 text-xs">{formErrors.year}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Contact Information</h3>
                      <div className="space-y-2">
                        <Label htmlFor="address" className="text-sm font-medium">Permanent Address *</Label>
                        <Textarea 
                          id="address" 
                          placeholder="Enter your permanent address" 
                          rows={3} 
                          value={signUpForm.address}
                          onChange={(e) => setSignUpForm(prev => ({ ...prev, address: e.target.value }))}
                          className={formErrors.address ? "border-red-500" : ""}
                        />
                        {formErrors.address && <p className="text-red-500 text-xs">{formErrors.address}</p>}
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="emergency-contact" className="text-sm font-medium">Emergency Contact Name *</Label>
                          <Input 
                            id="emergency-contact" 
                            placeholder="Parent/Guardian name" 
                            value={signUpForm.emergencyContactName}
                            onChange={(e) => setSignUpForm(prev => ({ ...prev, emergencyContactName: e.target.value }))}
                            className={formErrors.emergencyContactName ? "border-red-500" : ""}
                          />
                          {formErrors.emergencyContactName && <p className="text-red-500 text-xs">{formErrors.emergencyContactName}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="emergency-phone" className="text-sm font-medium">Emergency Contact Phone *</Label>
                          <Input 
                            id="emergency-phone" 
                            type="tel" 
                            placeholder="Emergency contact number" 
                            value={signUpForm.emergencyContactPhone}
                            onChange={(e) => setSignUpForm(prev => ({ ...prev, emergencyContactPhone: e.target.value }))}
                            className={formErrors.emergencyContactPhone ? "border-red-500" : ""}
                          />
                          {formErrors.emergencyContactPhone && <p className="text-red-500 text-xs">{formErrors.emergencyContactPhone}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Password Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Security</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="password" className="text-sm font-medium">Password *</Label>
                          <div className="relative">
                            <Input 
                              id="password" 
                              type={showPassword ? "text" : "password"} 
                              placeholder="Create a strong password" 
                              value={signUpForm.password}
                              onChange={(e) => setSignUpForm(prev => ({ ...prev, password: e.target.value }))}
                              className={formErrors.password ? "border-red-500 pr-10" : "pr-10"}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                          {formErrors.password && <p className="text-red-500 text-xs">{formErrors.password}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirm-password" className="text-sm font-medium">Confirm Password *</Label>
                          <div className="relative">
                            <Input 
                              id="confirm-password" 
                              type={showConfirmPassword ? "text" : "password"} 
                              placeholder="Confirm your password" 
                              value={signUpForm.confirmPassword}
                              onChange={(e) => setSignUpForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                              className={formErrors.confirmPassword ? "border-red-500 pr-10" : "pr-10"}
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                          {formErrors.confirmPassword && <p className="text-red-500 text-xs">{formErrors.confirmPassword}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Terms and Conditions */}
                    <div className="space-y-4">
                      <div className="flex items-start space-x-2">
                        <Checkbox 
                          id="terms" 
                          checked={agreeToTerms}
                          onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                        />
                        <div className="space-y-1">
                          <Label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer">
                            I agree to the <span className="text-indigo-600 hover:underline">Terms of Service</span> and <span className="text-indigo-600 hover:underline">Privacy Policy</span> *
                          </Label>
                          {formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}
                        </div>
                      </div>
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 text-lg"
                      disabled={isSignUpLoading}
                    >
                      {isSignUpLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Creating Account...
                        </>
                      ) : (
                        <>
                          <UserCheck className="w-5 h-5 mr-2" />
                          Create Student Account
                        </>
                      )}
                    </Button>
                    
                    <p className="text-xs text-gray-500 text-center">
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setShowSignupDialog(false);
                          setShowSignInDialog(true);
                        }}
                        className="text-indigo-600 hover:underline"
                      >
                        Sign in here
                      </button>
                    </p>
                  </form>
                </DialogContent>
              </Dialog>

              <Dialog open={showSignInDialog} onOpenChange={setShowSignInDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    Sign In
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="text-2xl text-indigo-900 flex items-center gap-2">
                      <Lock className="w-6 h-6" />
                      Sign In to StayEase
                    </DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSignInSubmit} className="space-y-6 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="role" className="text-sm font-medium">I am a</Label>
                      <Select value={signInType} onValueChange={(value: any) => setSignInType(value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="student">👨‍🎓 Student</SelectItem>
                          <SelectItem value="warden">🧑‍🏫 Warden</SelectItem>
                          <SelectItem value="admin">👩‍💼 Admin</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="signin-email" className="text-sm font-medium">Email Address</Label>
                      <Input 
                        id="signin-email" 
                        type="email" 
                        placeholder="Enter your email" 
                        value={signInForm.email}
                        onChange={(e) => setSignInForm(prev => ({ ...prev, email: e.target.value }))}
                        className={formErrors.email ? "border-red-500" : ""}
                      />
                      {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="signin-password" className="text-sm font-medium">Password</Label>
                      <div className="relative">
                        <Input 
                          id="signin-password" 
                          type={showPassword ? "text" : "password"} 
                          placeholder="Enter your password" 
                          value={signInForm.password}
                          onChange={(e) => setSignInForm(prev => ({ ...prev, password: e.target.value }))}
                          className={formErrors.password ? "border-red-500 pr-10" : "pr-10"}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {formErrors.password && <p className="text-red-500 text-xs">{formErrors.password}</p>}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="remember" 
                          checked={rememberMe}
                          onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                        />
                        <Label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer">
                          Remember me
                        </Label>
                      </div>
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="text-sm text-indigo-600 hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 text-lg"
                      disabled={isSignInLoading}
                    >
                      {isSignInLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Signing In...
                        </>
                      ) : (
                        <>
                          Sign In as {signInType.charAt(0).toUpperCase() + signInType.slice(1)}
                        </>
                      )}
                    </Button>
                    
                    <div className="text-center">
                      <p className="text-sm text-gray-600">
                        Don't have an account?{' '}
                        <button
                          type="button"
                          onClick={() => {
                            setShowSignInDialog(false);
                            setShowSignupDialog(true);
                          }}
                          className="text-indigo-600 hover:underline font-medium"
                        >
                          Sign up for free
                        </button>
                      </p>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-indigo-600"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="flex flex-col space-y-4">
                <a href="#home" className="text-gray-700 hover:text-indigo-600">Home</a>
                <a href="#about" className="text-gray-700 hover:text-indigo-600">About Us</a>
                <a href="#how-it-works" className="text-gray-700 hover:text-indigo-600">How It Works</a>
                <a href="#benefits" className="text-gray-700 hover:text-indigo-600">Benefits</a>
                <a href="#contact" className="text-gray-700 hover:text-indigo-600">Contact</a>
                <div className="flex flex-col space-y-2 pt-4 border-t">
                  <Button 
                    variant="outline" 
                    className="w-full border-indigo-200 text-indigo-600 hover:bg-indigo-50"
                    onClick={() => setShowSignupDialog(true)}
                  >
                    Sign Up
                  </Button>
                  <Button 
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                    onClick={() => setShowSignInDialog(true)}
                  >
                    Sign In
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-8 lg:mb-0">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                Smarter Hostel Life
                <span className="block text-indigo-600">
                  Begins with StayEase
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Book rooms, track attendance, get outpasses, and more — all in one digital platform for students and staff.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Button 
                  size="lg" 
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-lg px-8 py-6"
                  onClick={() => setShowSignupDialog(true)}
                >
                  Get Started Today
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg px-8 py-6 border-2 border-indigo-200 text-indigo-600 hover:bg-indigo-50"
                  onClick={() => setShowSignInDialog(true)}
                >
                  Sign In
                </Button>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Free for students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>24/7 support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Secure & reliable</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-1 gap-6">
                <div className="relative group">
                  <img 
                    src="/lovable-uploads/b656be90-cd39-4db9-8821-e30992a14dcd.png" 
                    alt="Modern hostel room with bunk beds" 
                    className="w-full h-96 object-cover rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                </div>
                <div className="relative group">
                  <img 
                    src="/lovable-uploads/736dde2d-9054-444f-bcf0-039a05e22975.png" 
                    alt="Students socializing in hostel common area" 
                    className="w-full h-80 object-cover rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-indigo-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
                About StayEase
              </h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center justify-center mb-6">
                    <Building2 className="w-16 h-16 text-indigo-600" />
                  </div>
                  <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                    StayEase is a comprehensive digital platform designed to revolutionize hostel management in educational institutions. 
                    We bridge the gap between traditional hostel operations and modern technology, creating seamless experiences for students, 
                    wardens, and administrators alike.
                  </p>
                  <p className="text-lg text-gray-600 mb-8">
                    Our mission is to simplify hostel life through intelligent automation, transparent communication, and user-friendly interfaces 
                    that make daily operations effortless and efficient.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">10,000+ Students</h3>
                  </div>
                  <p className="text-gray-600">Already using StayEase across 50+ educational institutions</p>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">99.9% Uptime</h3>
                  </div>
                  <p className="text-gray-600">Reliable service with enterprise-grade security and data protection</p>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">24/7 Support</h3>
                  </div>
                  <p className="text-gray-600">Round-the-clock technical support and customer service</p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <Button 
                size="lg" 
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-6 text-lg"
                onClick={() => setShowDetailedFeatures(true)}
              >
                Explore All Features
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features Modal */}
      <Dialog open={showDetailedFeatures} onOpenChange={setShowDetailedFeatures}>
        <DialogContent className="sm:max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-indigo-900">Complete Platform Features</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Student Features */}
              <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-indigo-200 cursor-pointer" onClick={() => setShowStudentFeatures(true)}>
                <CardHeader>
                  <div className="text-5xl mb-4">👨‍🎓</div>
                  <CardTitle className="text-2xl text-gray-900">Student Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {["Room booking", "Outpass requests", "Mess management", "Attendance tracking"].map((feature, idx) => (
                      <li key={idx} className="flex items-center justify-center space-x-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                    View Student Features
                  </Button>
                </CardContent>
              </Card>

              {/* Warden Features */}
              <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-purple-200 cursor-pointer" onClick={() => setShowWardenFeatures(true)}>
                <CardHeader>
                  <div className="text-5xl mb-4">🧑‍🏫</div>
                  <CardTitle className="text-2xl text-gray-900">Warden Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {["Mark attendance", "Approve requests", "Handle complaints", "Send announcements"].map((feature, idx) => (
                      <li key={idx} className="flex items-center justify-center space-x-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    View Warden Features
                  </Button>
                </CardContent>
              </Card>

              {/* Admin Features */}
              <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-green-200 cursor-pointer" onClick={() => setShowAdminFeatures(true)}>
                <CardHeader>
                  <div className="text-5xl mb-4">👩‍💼</div>
                  <CardTitle className="text-2xl text-gray-900">Admin Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {["Hostel analytics", "Manage staff", "Export reports", "System config"].map((feature, idx) => (
                      <li key={idx} className="flex items-center justify-center space-x-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    View Admin Features
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full mb-6">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started with StayEase in three simple steps and transform your hostel experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                step: "1", 
                title: "Create Account", 
                description: "Sign up with your student ID and basic information. Get instant access to your personalized dashboard.",
                icon: FileText,
                color: "from-blue-500 to-indigo-600",
                bgColor: "bg-blue-50"
              },
              { 
                step: "2", 
                title: "Choose Your Role", 
                description: "Select whether you're a student, warden, or admin. Each role has tailored features and permissions.",
                icon: UserCheck,
                color: "from-purple-500 to-pink-600",
                bgColor: "bg-purple-50"
              },
              { 
                step: "3", 
                title: "Start Managing", 
                description: "Access all hostel services from your dashboard. Book rooms, track attendance, and stay connected.",
                icon: Zap,
                color: "from-green-500 to-teal-600",
                bgColor: "bg-green-50"
              }
            ].map((item, index) => (
              <Card key={index} className={`text-center group hover:shadow-2xl transition-all duration-300 hover:-translate-y-4 ${item.bgColor} border-0`}>
                <CardHeader className="pb-4">
                  <div className={`w-20 h-20 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                    <item.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className={`w-8 h-8 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center text-white text-sm font-bold mx-auto mb-4`}>
                    {item.step}
                  </div>
                  <CardTitle className="text-2xl font-bold mb-4 text-gray-900">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed text-lg">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-full mb-6">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose StayEase?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built for modern hostels with cutting-edge technology and student-centered design
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Globe,
                title: "Centralized Management",
                description: "Manage multiple hostels and rooms from a single dashboard with real-time synchronization",
                color: "from-blue-500 to-indigo-600"
              },
              {
                icon: Smartphone,
                title: "Mobile Responsive",
                description: "Access from anywhere on any device - desktop, tablet, or smartphone with full functionality",
                color: "from-purple-500 to-pink-600"
              },
              {
                icon: Lock,
                title: "Secure Authentication",
                description: "Role-based access control with encrypted data and secure login for each user type",
                color: "from-green-500 to-teal-600"
              },
              {
                icon: Download,
                title: "Digital Reports",
                description: "Generate and download comprehensive reports, receipts, and analytics in multiple formats",
                color: "from-orange-500 to-red-600"
              },
              {
                icon: MessageSquare,
                title: "Transparent Communication",
                description: "Real-time notifications, announcements, and direct messaging between all stakeholders",
                color: "from-cyan-500 to-blue-600"
              },
              {
                icon: BarChart3,
                title: "Scalable Architecture",
                description: "Easily scale to accommodate multiple hostels, floors, and thousands of students",
                color: "from-violet-500 to-purple-600"
              }
            ].map((benefit, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white border-0">
                <CardHeader>
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Student Features Modal */}
      <Dialog open={showStudentFeatures} onOpenChange={setShowStudentFeatures}>
        <DialogContent className="sm:max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-indigo-900 flex items-center gap-3">
              <span className="text-3xl">👨‍🎓</span>
              Student Dashboard Features
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <div className="grid md:grid-cols-2 gap-6">
              {studentDashboardFeatures.map((feature, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow border-indigo-100">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle className="text-lg text-gray-900">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Warden Features Modal */}
      <Dialog open={showWardenFeatures} onOpenChange={setShowWardenFeatures}>
        <DialogContent className="sm:max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-indigo-900 flex items-center gap-3">
              <span className="text-3xl">🧑‍🏫</span>
              Warden Dashboard Features
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <div className="grid md:grid-cols-2 gap-6">
              {wardenDashboardFeatures.map((feature, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow border-purple-100">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle className="text-lg text-gray-900">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Admin Features Modal */}
      <Dialog open={showAdminFeatures} onOpenChange={setShowAdminFeatures}>
        <DialogContent className="sm:max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-indigo-900 flex items-center gap-3">
              <span className="text-3xl">👩‍💼</span>
              Admin Dashboard Features
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <div className="grid md:grid-cols-2 gap-6">
              {adminDashboardFeatures.map((feature, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow border-green-100">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle className="text-lg text-gray-900">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full mb-6">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Get in Touch
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Ready to transform your hostel experience? We'd love to hear from you and help you get started with StayEase.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Contact Form */}
              <div className="relative">
                <Card className="bg-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-300">
                  <CardHeader className="pb-6">
                    <CardTitle className="text-2xl text-gray-900 flex items-center gap-3">
                      <Mail className="w-6 h-6 text-indigo-600" />
                      Send us a message
                    </CardTitle>
                    <p className="text-gray-600">We typically respond within 24 hours</p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="contact-name" className="text-gray-700 font-medium">Full Name</Label>
                        <Input id="contact-name" placeholder="Your full name" className="border-gray-300 focus:border-indigo-500" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contact-email" className="text-gray-700 font-medium">Email Address</Label>
                        <Input id="contact-email" type="email" placeholder="your@email.com" className="border-gray-300 focus:border-indigo-500" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-subject" className="text-gray-700 font-medium">Subject</Label>
                      <Select>
                        <SelectTrigger className="border-gray-300 focus:border-indigo-500">
                          <SelectValue placeholder="Select a topic" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Inquiry</SelectItem>
                          <SelectItem value="demo">Request Demo</SelectItem>
                          <SelectItem value="support">Technical Support</SelectItem>
                          <SelectItem value="partnership">Partnership</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-message" className="text-gray-700 font-medium">Message</Label>
                      <Textarea 
                        id="contact-message" 
                        placeholder="Tell us about your hostel management needs..." 
                        rows={5}
                        className="border-gray-300 focus:border-indigo-500"
                      />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-lg py-6 shadow-lg hover:shadow-xl transition-all duration-300">
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                  </CardContent>
                </Card>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-3">
                    <Phone className="w-6 h-6 text-indigo-600" />
                    Contact Information
                  </h3>
                  <div className="space-y-6">
                    <Card className="bg-white border-indigo-100 hover:border-indigo-200 transition-colors p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                          <Mail className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">Email Us</p>
                          <p className="text-indigo-600 hover:text-indigo-700 cursor-pointer">support@stayease.com</p>
                        </div>
                      </div>
                    </Card>
                    
                    <Card className="bg-white border-indigo-100 hover:border-indigo-200 transition-colors p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                          <Phone className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">Call Us</p>
                          <p className="text-green-600 hover:text-green-700 cursor-pointer">+1 (555) 123-4567</p>
                        </div>
                      </div>
                    </Card>
                    
                    <Card className="bg-white border-indigo-100 hover:border-indigo-200 transition-colors p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                          <MapPin className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">Visit Us</p>
                          <p className="text-purple-600">123 University Ave, Campus City, CA 90210</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-3">
                    <Users className="w-6 h-6 text-indigo-600" />
                    Connect With Us
                  </h3>
                  <div className="flex space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center hover:from-blue-700 hover:to-blue-800 transition-all cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <Facebook className="w-7 h-7 text-white" />
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center hover:from-pink-600 hover:to-pink-700 transition-all cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.78 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-sky-600 rounded-full flex items-center justify-center hover:from-sky-600 hover:to-sky-700 transition-all cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <Twitter className="w-7 h-7 text-white" />
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-700 to-blue-800 rounded-full flex items-center justify-center hover:from-blue-800 hover:to-blue-900 transition-all cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <Linkedin className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <p className="text-gray-600 mt-4">Follow us for updates and tips on hostel management</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-8">
            {/* About StayEase */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">StayEase</span>
              </div>
              <p className="text-gray-300 mb-4 leading-relaxed">
                StayEase is a comprehensive digital platform revolutionizing hostel management in educational institutions. We simplify hostel life through intelligent automation and user-friendly interfaces.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer transform hover:scale-110">
                  <Facebook className="w-5 h-5 text-white" />
                </div>
                <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors cursor-pointer transform hover:scale-110">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.78 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center hover:bg-sky-600 transition-colors cursor-pointer transform hover:scale-110">
                  <Twitter className="w-5 h-5 text-white" />
                </div>
                <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors cursor-pointer transform hover:scale-110">
                  <Linkedin className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-3">
                {[
                  { name: 'Home', href: '#home' },
                  { name: 'About', href: '#about' },
                  { name: 'How It Works', href: '#how-it-works' },
                  { name: 'Benefits', href: '#benefits' },
                  { name: 'Contact', href: '#contact' }
                ].map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors hover:translate-x-1 transform inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                    <Mail className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-white">support@stayease.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="text-white">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Address</p>
                    <p className="text-white">123 University Ave<br/>Campus City, CA 90210</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Stay Updated</h3>
              <p className="text-gray-300 mb-4">Subscribe to our newsletter for updates and tips on hostel management.</p>
              <div className="space-y-3">
                <Input 
                  type="email" 
                  placeholder="Enter your email"
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-indigo-500"
                />
                <Button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white">
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-gray-400 mt-3">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-700 pt-6">
            <div className="text-center">
              <div className="text-gray-400 text-sm">
                <p>© 2025 StayEase. All rights reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
