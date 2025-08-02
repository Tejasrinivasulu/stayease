
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Calendar, AlertTriangle, PartyPopper, Settings, Megaphone, Pin, Clock } from 'lucide-react';

interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'General' | 'Mess' | 'Maintenance';
  date: string;
  time: string;
  hostel: string;
  priority: 'high' | 'medium' | 'low';
  pinned: boolean;
}

export const Announcements: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const announcements: Announcement[] = [
    {
      id: 'ANN001',
      title: 'Emergency: Water Supply Maintenance',
      content: 'Water supply will be interrupted from 2 PM to 6 PM today for maintenance work in V-Hostel blocks. Please store water in advance.',
      category: 'Maintenance',
      date: '2024-12-12',
      time: '10:30 AM',
      hostel: 'V-Hostel',
      priority: 'high',
      pinned: true
    },
    {
      id: 'ANN002',
      title: 'Christmas Festival Celebration',
      content: 'Join us for Christmas celebrations on December 25th at the hostel common area. Cultural programs, games, and special dinner arrangements will be made.',
      category: 'General',
      date: '2024-12-10',
      time: '2:00 PM',
      hostel: 'All Hostels',
      priority: 'medium',
      pinned: true
    },
    {
      id: 'ANN003',
      title: 'Mess Menu Updated - New Varieties Added',
      content: 'New weekly menu has been updated with more variety including South Indian breakfast options and continental dinner items.',
      category: 'Mess',
      date: '2024-12-08',
      time: '9:00 AM',
      hostel: 'All Hostels',
      priority: 'low',
      pinned: false
    },
    {
      id: 'ANN004',
      title: 'Wi-Fi Network Upgrade Scheduled',
      content: 'Internet connectivity will be improved with new equipment installation. Expect brief interruptions this weekend from 2 AM to 6 AM.',
      category: 'Maintenance',
      date: '2024-12-07',
      time: '4:30 PM',
      hostel: 'All Hostels',
      priority: 'medium',
      pinned: false
    },
    {
      id: 'ANN005',
      title: 'Sports Tournament Registration Open',
      content: 'Annual inter-hostel sports tournament registration is now open. Register before December 20th. Events include cricket, football, badminton, and table tennis.',
      category: 'General',
      date: '2024-12-05',
      time: '11:00 AM',
      hostel: 'All Hostels',
      priority: 'medium',
      pinned: false
    },
    {
      id: 'ANN006',
      title: 'Mess Timing Changes - Weekend',
      content: 'Weekend mess timings have been extended. Breakfast: 7:00 AM - 10:30 AM, Lunch: 12:00 PM - 3:00 PM, Dinner: 7:00 PM - 10:00 PM.',
      category: 'Mess',
      date: '2024-12-03',
      time: '6:00 PM',
      hostel: 'All Hostels',
      priority: 'low',
      pinned: false
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'maintenance': return <Settings className="w-5 h-5 text-blue-600" />;
      case 'mess': return <Megaphone className="w-5 h-5 text-orange-600" />;
      case 'general': return <PartyPopper className="w-5 h-5 text-green-600" />;
      default: return <Megaphone className="w-5 h-5 text-gray-600" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'maintenance': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'mess': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'general': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const filteredAnnouncements = announcements
    .filter(announcement => {
      const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           announcement.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || announcement.category.toLowerCase() === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'pinned') {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
      }
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

  const pinnedAnnouncements = filteredAnnouncements.filter(a => a.pinned);
  const regularAnnouncements = filteredAnnouncements.filter(a => !a.pinned);

  const categoryStats = {
    general: announcements.filter(a => a.category === 'General').length,
    mess: announcements.filter(a => a.category === 'Mess').length,
    maintenance: announcements.filter(a => a.category === 'Maintenance').length
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Announcements</h1>
          <p className="text-gray-600">Stay updated with latest hostel notifications and news</p>
        </div>
        <Badge variant="outline" className="flex items-center gap-2">
          <Pin className="w-4 h-4" />
          {pinnedAnnouncements.length} Pinned
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Settings className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-blue-700">{categoryStats.maintenance}</div>
            <div className="text-sm text-blue-600">Maintenance</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Megaphone className="w-6 h-6 text-orange-600" />
            </div>
            <div className="text-2xl font-bold text-orange-700">{categoryStats.mess}</div>
            <div className="text-sm text-orange-600">Mess</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <PartyPopper className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-green-700">{categoryStats.general}</div>
            <div className="text-sm text-green-600">General</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <AlertTriangle className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-purple-700">{announcements.length}</div>
            <div className="text-sm text-purple-600">Total</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search announcements..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="general">General</SelectItem>
                <SelectItem value="mess">Mess</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="pinned">Pinned First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Pinned Announcements */}
      {pinnedAnnouncements.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Pin className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-semibold text-gray-800">Pinned Announcements</h2>
          </div>
          {pinnedAnnouncements.map((announcement) => (
            <Card key={announcement.id} className={`border-l-4 ${getPriorityColor(announcement.priority)} shadow-md`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getCategoryIcon(announcement.category)}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg text-gray-900">{announcement.title}</h3>
                        <Pin className="w-4 h-4 text-red-500" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getCategoryColor(announcement.category)}>
                      {announcement.category}
                    </Badge>
                    {announcement.priority === 'high' && (
                      <Badge className="bg-red-100 text-red-800 border-red-200">
                        High Priority
                      </Badge>
                    )}
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4 leading-relaxed">{announcement.content}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(announcement.date).toLocaleDateString()} at {announcement.time}</span>
                    </div>
                    <div>
                      <span className="font-medium">Hostel:</span> {announcement.hostel}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">
                    #{announcement.id}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Regular Announcements */}
      <div className="space-y-4">
        {pinnedAnnouncements.length > 0 && (
          <h2 className="text-xl font-semibold text-gray-800">Recent Announcements</h2>
        )}
        
        {regularAnnouncements.map((announcement) => (
          <Card key={announcement.id} className={`border-l-4 ${getPriorityColor(announcement.priority)} hover:shadow-md transition-shadow`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getCategoryIcon(announcement.category)}
                  <h3 className="font-semibold text-lg text-gray-900">{announcement.title}</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getCategoryColor(announcement.category)}>
                    {announcement.category}
                  </Badge>
                  {announcement.priority === 'high' && (
                    <Badge className="bg-red-100 text-red-800 border-red-200">
                      High Priority
                    </Badge>
                  )}
                </div>
              </div>
              
              <p className="text-gray-700 mb-4 leading-relaxed">{announcement.content}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(announcement.date).toLocaleDateString()} at {announcement.time}</span>
                  </div>
                  <div>
                    <span className="font-medium">Hostel:</span> {announcement.hostel}
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  #{announcement.id}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAnnouncements.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center text-gray-500">
            <Megaphone className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-semibold mb-2">No announcements found</h3>
            <p>No announcements match your current search and filter criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
