
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  Utensils, 
  Coffee, 
  Soup, 
  Moon,
  MessageSquare,
  Star,
  Send,
  Eye
} from 'lucide-react';
import { format } from 'date-fns';

interface MealBooking {
  date: string;
  breakfast: boolean;
  lunch: boolean;
  dinner: boolean;
}

interface Feedback {
  rating: number;
  category: string;
  message: string;
  date: string;
}

interface MenuItem {
  name: string;
  description?: string;
}

interface DailyMenu {
  breakfast: MenuItem[];
  lunch: MenuItem[];
  dinner: MenuItem[];
}

const sampleMenu: DailyMenu = {
  breakfast: [
    { name: "Idli Sambar", description: "Steamed rice cakes with lentil curry" },
    { name: "Upma", description: "Semolina porridge with vegetables" },
    { name: "Poha", description: "Flattened rice with onions and spices" },
    { name: "Tea/Coffee", description: "Hot beverages" },
    { name: "Bread & Butter", description: "Fresh bread with butter and jam" }
  ],
  lunch: [
    { name: "Rice", description: "Steamed basmati rice" },
    { name: "Dal Tadka", description: "Yellow lentils with spices" },
    { name: "Rajma Curry", description: "Kidney beans in tomato gravy" },
    { name: "Mix Vegetable", description: "Seasonal mixed vegetables" },
    { name: "Roti", description: "Whole wheat flatbread" },
    { name: "Pickle & Papad", description: "Accompaniments" }
  ],
  dinner: [
    { name: "Jeera Rice", description: "Cumin flavored rice" },
    { name: "Paneer Butter Masala", description: "Cottage cheese in rich tomato gravy" },
    { name: "Aloo Gobi", description: "Potato and cauliflower curry" },
    { name: "Dal Makhani", description: "Creamy black lentils" },
    { name: "Chapati", description: "Soft wheat flatbread" },
    { name: "Salad", description: "Fresh cucumber and onion salad" }
  ]
};

export const MessBooking: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedMealMenu, setSelectedMealMenu] = useState<'breakfast' | 'lunch' | 'dinner' | null>(null);
  const [bookings, setBookings] = useState<MealBooking[]>([
    {
      date: format(new Date(), 'yyyy-MM-dd'),
      breakfast: true,
      lunch: true,
      dinner: false
    }
  ]);
  const [feedbackRating, setFeedbackRating] = useState<number>(0);
  const [feedbackCategory, setFeedbackCategory] = useState<string>('');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const { toast } = useToast();

  const getCurrentBooking = () => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    return bookings.find(b => b.date === dateStr) || {
      date: dateStr,
      breakfast: false,
      lunch: false,
      dinner: false
    };
  };

  const updateBooking = (mealType: 'breakfast' | 'lunch' | 'dinner', value: boolean) => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const existingBooking = bookings.find(b => b.date === dateStr);
    
    const newBooking = {
      date: dateStr,
      breakfast: existingBooking?.breakfast || false,
      lunch: existingBooking?.lunch || false,
      dinner: existingBooking?.dinner || false
    };
    
    newBooking[mealType] = value;

    if (existingBooking) {
      setBookings(bookings.map(b => b.date === dateStr ? newBooking : b));
    } else {
      setBookings([...bookings, newBooking]);
    }

    toast({
      title: "Meal Updated",
      description: `${mealType.charAt(0).toUpperCase() + mealType.slice(1)} ${value ? 'booked' : 'cancelled'} for ${format(selectedDate, 'PPP')}`,
    });
  };

  const handleFeedbackSubmit = () => {
    if (!feedbackRating || !feedbackCategory || !feedbackMessage.trim()) {
      toast({
        title: "Incomplete Feedback",
        description: "Please fill in all fields before submitting.",
        variant: "destructive"
      });
      return;
    }

    const feedback: Feedback = {
      rating: feedbackRating,
      category: feedbackCategory,
      message: feedbackMessage,
      date: format(new Date(), 'yyyy-MM-dd HH:mm:ss')
    };

    toast({
      title: "Feedback Submitted",
      description: "Thank you for your feedback! We'll use it to improve our services.",
    });

    // Reset form
    setFeedbackRating(0);
    setFeedbackCategory('');
    setFeedbackMessage('');
  };

  const currentBooking = getCurrentBooking();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mess Booking</h1>
          <p className="text-gray-600">Book your daily meals and view today's menu</p>
        </div>
        <Badge variant="outline" className="px-4 py-2">
          <Utensils className="w-4 h-4 mr-2" />
          Active Member
        </Badge>
      </div>

      {/* Main Booking Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Select Date</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-md border"
              disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
            />
          </CardContent>
        </Card>

        {/* Meal Booking */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Book Meals</span>
              <span className="text-sm font-normal text-gray-600">
                {format(selectedDate, 'PPP')}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Breakfast */}
            <div className="flex items-center justify-between p-4 border-2 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Coffee className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Breakfast</h3>
                  <p className="text-sm text-gray-600">7:00 AM - 9:00 AM</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedMealMenu(selectedMealMenu === 'breakfast' ? null : 'breakfast')}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Menu
                </Button>
                <Button
                  variant={currentBooking.breakfast ? "default" : "outline"}
                  size="lg"
                  onClick={() => updateBooking('breakfast', !currentBooking.breakfast)}
                  className="min-w-[100px]"
                >
                  {currentBooking.breakfast ? 'Booked ✓' : 'Book Now'}
                </Button>
              </div>
            </div>

            {/* Lunch */}
            <div className="flex items-center justify-between p-4 border-2 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Soup className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Lunch</h3>
                  <p className="text-sm text-gray-600">12:00 PM - 2:00 PM</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedMealMenu(selectedMealMenu === 'lunch' ? null : 'lunch')}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Menu
                </Button>
                <Button
                  variant={currentBooking.lunch ? "default" : "outline"}
                  size="lg"
                  onClick={() => updateBooking('lunch', !currentBooking.lunch)}
                  className="min-w-[100px]"
                >
                  {currentBooking.lunch ? 'Booked ✓' : 'Book Now'}
                </Button>
              </div>
            </div>

            {/* Dinner */}
            <div className="flex items-center justify-between p-4 border-2 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Moon className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Dinner</h3>
                  <p className="text-sm text-gray-600">7:00 PM - 9:00 PM</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedMealMenu(selectedMealMenu === 'dinner' ? null : 'dinner')}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Menu
                </Button>
                <Button
                  variant={currentBooking.dinner ? "default" : "outline"}
                  size="lg"
                  onClick={() => updateBooking('dinner', !currentBooking.dinner)}
                  className="min-w-[100px]"
                >
                  {currentBooking.dinner ? 'Booked ✓' : 'Book Now'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Daily Menu Display */}
      {selectedMealMenu && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 capitalize">
              <Utensils className="w-5 h-5" />
              {selectedMealMenu} Menu - {format(selectedDate, 'PPP')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sampleMenu[selectedMealMenu].map((item, index) => (
                <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                  <h4 className="font-semibold text-lg mb-1">{item.name}</h4>
                  {item.description && (
                    <p className="text-sm text-gray-600">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Feedback Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Share Your Feedback
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Rating */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Rate Your Experience</Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setFeedbackRating(star)}
                    className="transition-colors"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= feedbackRating 
                          ? 'fill-yellow-400 text-yellow-400' 
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Feedback Category</Label>
              <select
                value={feedbackCategory}
                onChange={(e) => setFeedbackCategory(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select category</option>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Your Feedback</Label>
            <Textarea
              placeholder="Share your thoughts about the mess service..."
              value={feedbackMessage}
              onChange={(e) => setFeedbackMessage(e.target.value)}
              className="min-h-[120px] resize-none"
            />
          </div>

          <Button 
            onClick={handleFeedbackSubmit}
            className="w-full md:w-auto px-8 py-3"
            size="lg"
          >
            <Send className="w-4 h-4 mr-2" />
            Submit Feedback
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
