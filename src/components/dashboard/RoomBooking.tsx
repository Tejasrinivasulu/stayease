import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Building2, MapPin, Thermometer, Users, QrCode, CheckCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

// Hostel configurations based on gender
const hostelConfig = {
  boys: [
    { id: 'v-hostel', name: 'V-Hostel', floors: 6, roomsPerFloor: 30, description: 'Premium hostel with modern amenities' },
    { id: 'garudadri', name: 'Garudadri', floors: 3, roomsPerFloor: 15, description: 'Traditional architecture with comfort' },
    { id: 'dj-plaza', name: 'DJ Plaza', floors: 3, roomsPerFloor: 10, description: 'Compact and cozy living spaces' }
  ],
  girls: [
    { id: 'm1-block', name: 'M1 Block', floors: 4, roomsPerFloor: 12, description: 'Modern facilities for girls' },
    { id: 'm2-block', name: 'M2 Block', floors: 3, roomsPerFloor: 15, description: 'Spacious rooms with study areas' },
    { id: 'nithya-block', name: 'Nithya Block', floors: 3, roomsPerFloor: 10, description: 'Secure and comfortable living' }
  ]
};

// Mock room data generator
const generateRoomData = (hostelId: string, floor: number, roomsPerFloor: number) => {
  const rooms = [];
  for (let i = 1; i <= roomsPerFloor; i++) {
    const roomNumber = `${floor}${i.toString().padStart(2, '0')}`;
    const occupancy = Math.floor(Math.random() * 7); // 0-6 occupants
    const capacity = [3, 4, 5, 6, 8][Math.floor(Math.random() * 5)];
    const hasAC = Math.random() > 0.4;
    
    rooms.push({
      id: `${hostelId}-${roomNumber}`,
      roomNumber,
      floor,
      capacity,
      occupancy,
      hasAC,
      status: occupancy === 0 ? 'available' : occupancy >= capacity ? 'full' : 'partial'
    });
  }
  return rooms;
};

// Mock user data - in real app, this would come from auth context
const mockUser = {
  name: 'John Doe',
  gender: 'boys', // 'boys' or 'girls'
  rollNumber: 'CSE2021001'
};

export const RoomBooking: React.FC = () => {
  const [selectedHostel, setSelectedHostel] = useState<string>('');
  const [selectedFloor, setSelectedFloor] = useState<number>(0);
  const [rooms, setRooms] = useState<any[]>([]);
  const [filters, setFilters] = useState({
    acType: 'all', // 'all', 'ac', 'non-ac'
    sharing: 'all' // 'all', '3', '4', '5', '6', '8'
  });
  const [bookingModal, setBookingModal] = useState<any>(null);
  const [confirmationModal, setConfirmationModal] = useState<any>(null);
  const { toast } = useToast();

  const availableHostels = hostelConfig[mockUser.gender as keyof typeof hostelConfig];
  const selectedHostelData = availableHostels.find(h => h.id === selectedHostel);

  const handleHostelSelect = (hostelId: string) => {
    setSelectedHostel(hostelId);
    setSelectedFloor(0);
    setRooms([]);
  };

  const handleFloorSelect = (floor: number) => {
    setSelectedFloor(floor);
    const hostelData = availableHostels.find(h => h.id === selectedHostel);
    if (hostelData) {
      const roomData = generateRoomData(selectedHostel, floor, hostelData.roomsPerFloor);
      setRooms(roomData);
    }
  };

  const filteredRooms = rooms.filter(room => {
    if (filters.acType !== 'all') {
      const hasAC = filters.acType === 'ac';
      if (room.hasAC !== hasAC) return false;
    }
    if (filters.sharing !== 'all') {
      if (room.capacity.toString() !== filters.sharing) return false;
    }
    return true;
  });

  const getRoomColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500 hover:bg-green-600';
      case 'partial': return 'bg-yellow-500 hover:bg-yellow-600';
      case 'full': return 'bg-red-500 cursor-not-allowed';
      default: return 'bg-gray-500';
    }
  };

  const handleRoomClick = (room: any) => {
    if (room.status === 'full') {
      toast({
        title: "Room Full",
        description: "This room is fully occupied.",
        variant: "destructive"
      });
      return;
    }
    setBookingModal(room);
  };

  const handleBookingConfirm = () => {
    const bookingData = {
      ...bookingModal,
      studentName: mockUser.name,
      rollNumber: mockUser.rollNumber,
      hostelName: selectedHostelData?.name,
      bookingId: `BK${Date.now()}`,
      bookingDate: new Date().toLocaleDateString()
    };
    
    setConfirmationModal(bookingData);
    setBookingModal(null);
    
    toast({
      title: "Booking Confirmed!",
      description: `Room ${bookingModal.roomNumber} has been booked successfully.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Book a Room</h1>
          <p className="text-gray-600 mt-1">Find and book your perfect hostel room</p>
        </div>
        <Badge variant="outline" className="text-lg px-4 py-2">
          {mockUser.gender === 'boys' ? '👨 Boys Hostels' : '👩 Girls Hostels'}
        </Badge>
      </div>

      {/* Hostel Selection */}
      {!selectedHostel && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableHostels.map((hostel) => (
            <Card key={hostel.id} className="hover:shadow-lg transition-all cursor-pointer border-2 hover:border-blue-500"
                  onClick={() => handleHostelSelect(hostel.id)}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Building2 className="w-8 h-8 text-blue-600" />
                  <div>
                    <CardTitle className="text-xl">{hostel.name}</CardTitle>
                    <p className="text-gray-600 text-sm">{hostel.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Floors:</span>
                    <span className="font-medium">{hostel.floors}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Rooms per floor:</span>
                    <span className="font-medium">{hostel.roomsPerFloor}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total rooms:</span>
                    <span className="font-medium">{hostel.floors * hostel.roomsPerFloor}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Floor Selection */}
      {selectedHostel && !selectedFloor && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Building2 className="w-6 h-6 text-blue-600" />
                <CardTitle>{selectedHostelData?.name}</CardTitle>
              </div>
              <Button variant="outline" onClick={() => setSelectedHostel('')}>
                Change Hostel
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Select Floor</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {Array.from({ length: selectedHostelData?.floors || 0 }, (_, i) => i + 1).map((floor) => (
                  <Button
                    key={floor}
                    variant="outline"
                    className="h-16 text-lg font-semibold hover:bg-blue-50 hover:border-blue-500"
                    onClick={() => handleFloorSelect(floor)}
                  >
                    Floor {floor}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Room Grid View */}
      {selectedFloor && rooms.length > 0 && (
        <div className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4" />
                  <Select value={filters.acType} onValueChange={(value) => setFilters({...filters, acType: value})}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="ac">AC</SelectItem>
                      <SelectItem value="non-ac">Non-AC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <Select value={filters.sharing} onValueChange={(value) => setFilters({...filters, sharing: value})}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sharing</SelectItem>
                      <SelectItem value="3">3 Sharing</SelectItem>
                      <SelectItem value="4">4 Sharing</SelectItem>
                      <SelectItem value="5">5 Sharing</SelectItem>
                      <SelectItem value="6">6 Sharing</SelectItem>
                      <SelectItem value="8">8 Sharing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button variant="outline" onClick={() => handleFloorSelect(0)}>
                  Change Floor
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Legend */}
          <div className="flex justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span>Partially Filled</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span>Full</span>
            </div>
          </div>

          {/* Room Grid */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedHostelData?.name} - Floor {selectedFloor}</CardTitle>
                <Badge variant="secondary">
                  {filteredRooms.length} rooms found
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
                {filteredRooms.map((room) => (
                  <div
                    key={room.id}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-white text-xs font-semibold transition-all ${getRoomColor(room.status)}`}
                    onClick={() => handleRoomClick(room)}
                  >
                    <div>{room.roomNumber}</div>
                    <div className="text-[10px] opacity-80">
                      {room.occupancy}/{room.capacity}
                    </div>
                    {room.hasAC && <div className="text-[8px]">AC</div>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Booking Modal */}
      <Dialog open={!!bookingModal} onOpenChange={() => setBookingModal(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Room Booking</DialogTitle>
          </DialogHeader>
          {bookingModal && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Student Name:</span>
                  <p className="font-medium">{mockUser.name}</p>
                </div>
                <div>
                  <span className="text-gray-600">Roll Number:</span>
                  <p className="font-medium">{mockUser.rollNumber}</p>
                </div>
                <div>
                  <span className="text-gray-600">Hostel:</span>
                  <p className="font-medium">{selectedHostelData?.name}</p>
                </div>
                <div>
                  <span className="text-gray-600">Floor:</span>
                  <p className="font-medium">{selectedFloor}</p>
                </div>
                <div>
                  <span className="text-gray-600">Room Number:</span>
                  <p className="font-medium">{bookingModal.roomNumber}</p>
                </div>
                <div>
                  <span className="text-gray-600">Type:</span>
                  <p className="font-medium">{bookingModal.hasAC ? 'AC' : 'Non-AC'}</p>
                </div>
                <div>
                  <span className="text-gray-600">Sharing:</span>
                  <p className="font-medium">{bookingModal.capacity} Sharing</p>
                </div>
                <div>
                  <span className="text-gray-600">Current Occupancy:</span>
                  <p className="font-medium">{bookingModal.occupancy}/{bookingModal.capacity}</p>
                </div>
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button variant="outline" onClick={() => setBookingModal(null)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleBookingConfirm} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Confirm Booking
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirmation Modal */}
      <Dialog open={!!confirmationModal} onOpenChange={() => setConfirmationModal(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              Booking Confirmed!
            </DialogTitle>
          </DialogHeader>
          {confirmationModal && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-green-800">Room Successfully Booked</h3>
                  <p className="text-green-600">Booking ID: {confirmationModal.bookingId}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Student:</span>
                  <p className="font-medium">{confirmationModal.studentName}</p>
                </div>
                <div>
                  <span className="text-gray-600">Room:</span>
                  <p className="font-medium">{confirmationModal.roomNumber}</p>
                </div>
                <div>
                  <span className="text-gray-600">Hostel:</span>
                  <p className="font-medium">{confirmationModal.hostelName}</p>
                </div>
                <div>
                  <span className="text-gray-600">Date:</span>
                  <p className="font-medium">{confirmationModal.bookingDate}</p>
                </div>
              </div>

              <div className="text-center space-y-3">
                <div className="flex items-center justify-center gap-2">
                  <QrCode className="w-5 h-5" />
                  <span className="font-medium">Room Entry QR Code</span>
                </div>
                <div className="flex justify-center">
                  <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                    <QRCodeSVG 
                      value={JSON.stringify({
                        bookingId: confirmationModal.bookingId,
                        studentName: confirmationModal.studentName,
                        roomNumber: confirmationModal.roomNumber,
                        hostelName: confirmationModal.hostelName
                      })}
                      size={150}
                    />
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Use this QR code for room entry verification
                </p>
              </div>

              <Button onClick={() => setConfirmationModal(null)} className="w-full">
                Close
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
