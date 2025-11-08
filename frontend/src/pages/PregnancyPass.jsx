import React, { useState } from 'react';
import { CheckCircle, Heart, Clock, Smartphone, Users, Calendar, Star, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import BookingModal from '../components/BookingModal';
import { pregnancyPassData } from '../mock';

const PregnancyPass = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-yellow-50 via-white to-yellow-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <div className="inline-block">
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-6 py-2 rounded-full font-bold text-lg">
                LIMITED AVAILABILITY
              </div>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              {pregnancyPassData.title}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {pregnancyPassData.tagline}
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border-4 border-yellow-400">
            <div className="text-center mb-8">
              <div className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-8 py-4 rounded-2xl mb-4">
                <p className="text-4xl font-bold">{pregnancyPassData.mainOffer}</p>
              </div>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                {pregnancyPassData.description}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="aspect-video bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <Heart className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">Happy Mom Placeholder</p>
                </div>
              </div>
              <div className="aspect-video bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <Heart className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">Baby Ultrasound Placeholder</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <Button
                onClick={() => setIsBookingOpen(true)}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white px-12 py-6 text-xl font-bold shadow-xl hover:shadow-2xl transition-all"
              >
                <Calendar className="w-6 h-6 mr-3" />
                Get Your Pregnancy Pass
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What's Included</h2>
            <p className="text-xl text-gray-600">Everything you need for a comfortable pregnancy journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pregnancyPassData.benefits.map((benefit, index) => {
              const icons = [Clock, Smartphone, Users];
              const Icon = icons[index];
              
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl border-2 border-yellow-200 hover:border-yellow-400 transition-colors shadow-lg hover:shadow-xl"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose Pregnancy Pass?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Flat 50% Discount</h4>
                  <p className="text-gray-600 text-sm">On every pregnancy-related scan until delivery</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">No Waiting Time</h4>
                  <p className="text-gray-600 text-sm">Priority VIP slots at your convenience</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Digital Memories</h4>
                  <p className="text-gray-600 text-sm">3D/4D photos and videos sent to your phone</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Expert Care</h4>
                  <p className="text-gray-600 text-sm">Personalized support and guidance throughout</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Advanced Technology</h4>
                  <p className="text-gray-600 text-sm">GE Voluson ultrasound for crystal-clear images</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Complete Journey</h4>
                  <p className="text-gray-600 text-sm">Valid from early pregnancy to delivery day</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">What Parents Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                text: "The Pregnancy Pass made our journey so comfortable. Priority slots meant no waiting, and seeing our baby in 3D was magical!",
                rating: 5
              },
              {
                name: "Amit & Neha",
                text: "Best decision we made! The 50% discount and personalized care made every visit special. Highly recommended!",
                rating: 5
              },
              {
                name: "Ritu Verma",
                text: "The staff was so caring and Dr. Singla's expertise gave us peace of mind. The digital photos are precious memories!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-yellow-50 to-white p-6 rounded-2xl shadow-lg border border-yellow-100">
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-yellow-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">{pregnancyPassData.cta}</h2>
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-center text-white mb-2">
              <AlertCircle className="w-6 h-6 mr-2" />
              <p className="text-lg font-semibold">{pregnancyPassData.urgency}</p>
            </div>
          </div>
          <Button
            onClick={() => setIsBookingOpen(true)}
            className="bg-white text-yellow-600 hover:bg-yellow-50 px-12 py-6 text-xl font-bold shadow-2xl hover:shadow-3xl transition-all"
          >
            <Calendar className="w-6 h-6 mr-3" />
            Book Now
          </Button>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        passType="pregnancy-pass"
      />
    </div>
  );
};

export default PregnancyPass;