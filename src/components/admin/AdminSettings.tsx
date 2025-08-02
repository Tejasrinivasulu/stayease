import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Settings, Save, Shield, Database, Bell, Palette, Globe, User, Lock, Mail, Phone, Eye, EyeOff, UserCircle } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export const AdminSettings = () => {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'admin@stayease.com',
    phone: '+1 234-567-8900',
    role: 'System Administrator',
    department: 'IT Administration',
    joinDate: '2023-01-15'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [settings, setSettings] = useState({
    platformName: 'StayEase',
    timezone: 'UTC-5',
    currency: 'USD',
    contactEmail: 'admin@stayease.com',
    contactPhone: '+1 234-567-8900',
    enableOutpass: true,
    enableComplaints: true,
    enableMessBooking: true,
    enableNotifications: true,
    maintenanceMode: false,
    autoBackup: true,
    darkMode: false
  });

  const handleProfileChange = (key: string, value: any) => {
    setProfileData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handlePasswordChange = (key: string, value: any) => {
    setPasswordData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
        title: "✅ Profile Updated",
        description: "Your profile information has been updated successfully",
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

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        title: "❌ Password Mismatch",
        description: "New password and confirm password do not match.",
        variant: "destructive",
      });
      return;
    }

    if (passwordData.newPassword.length < 8) {
      toast({
        title: "❌ Password Too Short",
        description: "Password must be at least 8 characters long.",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      toast({
        title: "✅ Password Changed",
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

  const handleSaveSettings = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast({
        title: "✅ Settings Saved",
        description: "All settings have been updated successfully",
      });
    } catch (error) {
      toast({
        title: "❌ Save Failed",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-xl">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Settings className="h-8 w-8" />
            Account & System Settings
          </h1>
          <p className="text-blue-100 mt-2">Manage your profile, security, and platform settings</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Information */}
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCircle className="h-5 w-5 text-blue-600" />
              Profile Information
            </CardTitle>
            <CardDescription>
              View and update your personal information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center mb-6">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <UserCircle className="h-12 w-12 text-white" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={profileData.firstName}
                  onChange={(e) => handleProfileChange('firstName', e.target.value)}
                  className="focus:border-blue-500"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={profileData.lastName}
                  onChange={(e) => handleProfileChange('lastName', e.target.value)}
                  className="focus:border-blue-500"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="profileEmail" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email Address
              </Label>
              <Input
                id="profileEmail"
                type="email"
                value={profileData.email}
                onChange={(e) => handleProfileChange('email', e.target.value)}
                className="focus:border-blue-500"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="profilePhone" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Phone Number
              </Label>
              <Input
                id="profilePhone"
                value={profileData.phone}
                onChange={(e) => handleProfileChange('phone', e.target.value)}
                className="focus:border-blue-500"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">Role</Label>
              <Input
                id="role"
                value={profileData.role}
                readOnly
                className="bg-gray-100 dark:bg-gray-800"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="department">Department</Label>
              <Input
                id="department"
                value={profileData.department}
                onChange={(e) => handleProfileChange('department', e.target.value)}
                className="focus:border-blue-500"
              />
            </div>
            <Button 
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {isSaving ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              {isSaving ? 'Updating...' : 'Update Profile'}
            </Button>
          </CardContent>
        </Card>

        {/* Change Password */}
        <Card className="border-l-4 border-l-red-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-red-600" />
              Change Password
              <Badge variant="destructive">Security</Badge>
            </CardTitle>
            <CardDescription>
              Update your account password for security
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <div className="relative">
                <Input
                  id="currentPassword"
                  type={showCurrentPassword ? "text" : "password"}
                  value={passwordData.currentPassword}
                  onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                  className="focus:border-red-500 pr-10"
                  placeholder="Enter current password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-500" />
                  )}
                </Button>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="newPassword">New Password</Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  type={showNewPassword ? "text" : "password"}
                  value={passwordData.newPassword}
                  onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                  className="focus:border-red-500 pr-10"
                  placeholder="Enter new password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-500" />
                  )}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Password must be at least 8 characters long
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={passwordData.confirmPassword}
                  onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                  className="focus:border-red-500 pr-10"
                  placeholder="Confirm new password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-500" />
                  )}
                </Button>
              </div>
            </div>
            <Button 
              onClick={handleChangePassword}
              disabled={isSaving || !passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword}
              className="w-full bg-red-600 hover:bg-red-700"
            >
              {isSaving ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              ) : (
                <Lock className="h-4 w-4 mr-2" />
              )}
              {isSaving ? 'Changing...' : 'Change Password'}
            </Button>
          </CardContent>
        </Card>

        {/* Platform Configuration */}
        <Card className="border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-green-600" />
              Platform Configuration
            </CardTitle>
            <CardDescription>
              Basic platform settings and information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="platformName" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Platform Name
              </Label>
              <Input
                id="platformName"
                value={settings.platformName}
                onChange={(e) => handleSettingChange('platformName', e.target.value)}
                className="focus:border-blue-500"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="timezone">Default Timezone</Label>
              <Select value={settings.timezone} onValueChange={(value) => handleSettingChange('timezone', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="UTC-5">UTC-5 (Eastern)</SelectItem>
                  <SelectItem value="UTC-6">UTC-6 (Central)</SelectItem>
                  <SelectItem value="UTC-7">UTC-7 (Mountain)</SelectItem>
                  <SelectItem value="UTC-8">UTC-8 (Pacific)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="currency">Currency</Label>
              <Select value={settings.currency} onValueChange={(value) => handleSettingChange('currency', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="EUR">EUR (€)</SelectItem>
                  <SelectItem value="GBP">GBP (£)</SelectItem>
                  <SelectItem value="INR">INR (₹)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contactEmail" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Contact Email
              </Label>
              <Input
                id="contactEmail"
                type="email"
                value={settings.contactEmail}
                onChange={(e) => handleSettingChange('contactEmail', e.target.value)}
                className="focus:border-blue-500"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contactPhone" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Contact Phone
              </Label>
              <Input
                id="contactPhone"
                value={settings.contactPhone}
                onChange={(e) => handleSettingChange('contactPhone', e.target.value)}
                className="focus:border-blue-500"
              />
            </div>
          </CardContent>
        </Card>

        {/* Feature Modules */}
        <Card className="border-l-4 border-l-purple-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-purple-600" />
              Feature Modules
              <Badge className="bg-purple-100 text-purple-800">Active</Badge>
            </CardTitle>
            <CardDescription>
              Enable or disable platform features
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="enableOutpass" className="font-medium">Outpass System</Label>
                <p className="text-sm text-muted-foreground">
                  Allow students to request outpasses
                </p>
              </div>
              <Switch
                id="enableOutpass"
                checked={settings.enableOutpass}
                onCheckedChange={(checked) => handleSettingChange('enableOutpass', checked)}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="enableComplaints" className="font-medium">Complaint Management</Label>
                <p className="text-sm text-muted-foreground">
                  Enable complaint submission and tracking
                </p>
              </div>
              <Switch
                id="enableComplaints"
                checked={settings.enableComplaints}
                onCheckedChange={(checked) => handleSettingChange('enableComplaints', checked)}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="enableMessBooking" className="font-medium">Mess Booking</Label>
                <p className="text-sm text-muted-foreground">
                  Allow students to book mess plans
                </p>
              </div>
              <Switch
                id="enableMessBooking"
                checked={settings.enableMessBooking}
                onCheckedChange={(checked) => handleSettingChange('enableMessBooking', checked)}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="enableNotifications" className="font-medium">Push Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Send notifications to users
                </p>
              </div>
              <Switch
                id="enableNotifications"
                checked={settings.enableNotifications}
                onCheckedChange={(checked) => handleSettingChange('enableNotifications', checked)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Security */}
      <Card className="border-l-4 border-l-red-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-red-600" />
            System Security
            <Badge variant="destructive">Critical</Badge>
          </CardTitle>
          <CardDescription>
            Security and maintenance settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="maintenanceMode" className="font-medium flex items-center gap-2">
                <Lock className="h-4 w-4" />
                Maintenance Mode
              </Label>
              <p className="text-sm text-muted-foreground">
                Enable to restrict access during maintenance
              </p>
            </div>
            <Switch
              id="maintenanceMode"
              checked={settings.maintenanceMode}
              onCheckedChange={(checked) => handleSettingChange('maintenanceMode', checked)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="autoBackup" className="font-medium flex items-center gap-2">
                <Database className="h-4 w-4" />
                Automatic Backup
              </Label>
              <p className="text-sm text-muted-foreground">
                Daily automated database backups
              </p>
            </div>
            <Switch
              id="autoBackup"
              checked={settings.autoBackup}
              onCheckedChange={(checked) => handleSettingChange('autoBackup', checked)}
            />
          </div>
          <div className="grid gap-2 mt-4">
            <Label htmlFor="backupLocation">Backup Location</Label>
            <Input
              id="backupLocation"
              placeholder="/backups/stayease"
              disabled={!settings.autoBackup}
              className={!settings.autoBackup ? 'opacity-50' : ''}
            />
          </div>
        </CardContent>
      </Card>

      {/* Save All Settings Button */}
      <div className="flex justify-end">
        <Button 
          onClick={handleSaveSettings}
          disabled={isSaving}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
          size="lg"
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          {isSaving ? 'Saving All Settings...' : 'Save All Settings'}
        </Button>
      </div>
    </div>
  );
};
