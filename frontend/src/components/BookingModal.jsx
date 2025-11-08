import React, { useState } from 'react';
import { X, Calendar, User, Phone, Mail, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { toast } from 'sonner';

const BookingModal = ({ isOpen, onClose, passType = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    scanType: passType || '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    console.log('Booking submitted:', formData);
    toast.success('Booking request submitted successfully! We will contact you shortly.');
    onClose();
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      scanType: passType || '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Book Your Scan</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center text-gray-700">
              <User className="w-4 h-4 mr-2" />
              Full Name *
            </Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              className="border-gray-300 focus:border-yellow-500 focus:ring-yellow-500"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center text-gray-700">
              <Mail className="w-4 h-4 mr-2" />
              Email Address *
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
              className="border-gray-300 focus:border-yellow-500 focus:ring-yellow-500"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center text-gray-700">
              <Phone className="w-4 h-4 mr-2" />
              Phone Number *
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="800 800 2205"
              className="border-gray-300 focus:border-yellow-500 focus:ring-yellow-500"
            />
          </div>

          {/* Date and Time Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center text-gray-700">
                <Calendar className="w-4 h-4 mr-2" />
                Preferred Date *
              </Label>
              <Input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="border-gray-300 focus:border-yellow-500 focus:ring-yellow-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center text-gray-700">
                <Clock className="w-4 h-4 mr-2" />
                Preferred Time *
              </Label>
              <Select
                name="time"
                value={formData.time}
                onValueChange={(value) => setFormData({ ...formData, time: value })}
                required
              >
                <SelectTrigger className="border-gray-300 focus:border-yellow-500 focus:ring-yellow-500">
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="09:00">09:00 AM</SelectItem>
                  <SelectItem value="10:00">10:00 AM</SelectItem>
                  <SelectItem value="11:00">11:00 AM</SelectItem>
                  <SelectItem value="12:00">12:00 PM</SelectItem>
                  <SelectItem value="13:00">01:00 PM</SelectItem>
                  <SelectItem value="14:00">02:00 PM</SelectItem>
                  <SelectItem value="15:00">03:00 PM</SelectItem>
                  <SelectItem value="16:00">04:00 PM</SelectItem>
                  <SelectItem value="17:00">05:00 PM</SelectItem>
                  <SelectItem value="18:00">06:00 PM</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Scan Type */}
          <div className="space-y-2">
            <Label className="text-gray-700">Scan Type *</Label>
            <Select
              name="scanType"
              value={formData.scanType}
              onValueChange={(value) => setFormData({ ...formData, scanType: value })}
              required
            >
              <SelectTrigger className="border-gray-300 focus:border-yellow-500 focus:ring-yellow-500">
                <SelectValue placeholder="Select scan type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pregnancy-pass">Pregnancy Pass</SelectItem>
                <SelectItem value="vip-pass">VIP Pass</SelectItem>
                <SelectItem value="3d-4d-ultrasound">3D & 4D Ultrasound</SelectItem>
                <SelectItem value="pregnancy-scan">Pregnancy Scan</SelectItem>
                <SelectItem value="general-diagnostics">General Diagnostics</SelectItem>
                <SelectItem value="health-screening">Health Screening</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-gray-700">
              Additional Information (Optional)
            </Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Any specific requirements or questions..."
              rows={4}
              className="border-gray-300 focus:border-yellow-500 focus:ring-yellow-500"
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1 border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white font-semibold"
            >
              Submit Booking Request
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;