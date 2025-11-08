import React, { useState } from 'react';
import { CheckCircle, Shield, Clock, Smartphone, Award, Calendar, Star, AlertCircle, Activity } from 'lucide-react';
import { Button } from '../components/ui/button';
import BookingModal from '../components/BookingModal';
import { vipPassData } from '../mock';

const VIPPass = () => {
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
              {vipPassData.title}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {vipPassData.subtitle}
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border-4 border-yellow-400">
            <div className="text-center mb-8">
              <div className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-8 py-4 rounded-2xl mb-4">
                <p className="text-4xl font-bold">50% OFF All Scans for 6 Months</p>
              </div>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                {vipPassData.tagline}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="aspect-video bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <Shield className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">Healthcare Professional Placeholder</p>
                </div>
              </div>
              <div className="aspect-video bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <Activity className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">Diagnostic Scan Placeholder</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <Button
                onClick={() => setIsBookingOpen(true)}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white px-12 py-6 text-xl font-bold shadow-xl hover:shadow-2xl transition-all"
              >
                <Calendar className="w-6 h-6 mr-3" />
                Get Your VIP Pass
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete Healthcare Coverage</h2>
            <p className="text-xl text-gray-600">Premium benefits designed for your peace of mind</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {vipPassData.benefits.map((benefit, index) => {
              const icons = [Award, Clock, Smartphone, Shield];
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

      {/* Coverage Details */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What's Covered?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Abdominal Scans', desc: 'Liver, kidney, pancreas, spleen' },
                { title: 'Pelvic Scans', desc: 'Complete pelvic region imaging' },
                { title: 'Thyroid Scans', desc: 'Comprehensive thyroid assessment' },
                { title: 'Breast Scans', desc: 'Early detection screening' },
                { title: 'Vascular Scans', desc: 'Blood vessel and circulation' },
                { title: 'Musculoskeletal', desc: 'Joints, muscles, tendons' },
                { title: 'Cardiac Scans', desc: 'Heart and cardiovascular system' },
                { title: 'Pregnancy Scans', desc: 'All trimester monitoring' },
                { title: 'Preventive Screening', desc: 'Free comprehensive check-up' }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-yellow-50 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why VIP Pass */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Why Choose VIP Pass?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl shadow-lg border border-yellow-100">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Massive Savings</h3>
              <p className="text-gray-700">Save thousands with 50% off on unlimited scans for 6 months. Quality healthcare at half the cost.</p>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl shadow-lg border border-yellow-100">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Zero Wait Time</h3>
              <p className="text-gray-700">Skip the queue with priority VIP slots. Book at your convenience and walk in without delays.</p>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl shadow-lg border border-yellow-100">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Digital Convenience</h3>
              <p className="text-gray-700">Get reports and instructions directly on your phone. Access your health data anytime, anywhere.</p>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl shadow-lg border border-yellow-100">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Preventive Care</h3>
              <p className="text-gray-700">Free comprehensive health screening to detect early signs of diseases. Prevention is better than cure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">What Our VIP Members Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Kumar",
                text: "The VIP Pass saved me so much money! Got all my family's scans done with priority service. Worth every penny!",
                rating: 5
              },
              {
                name: "Anjali Mehta",
                text: "No more waiting in long queues. The priority slots and digital reports make healthcare so convenient.",
                rating: 5
              },
              {
                name: "Vikram Singh",
                text: "The free health screening detected early signs that I wasn't aware of. This pass literally saved my life!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-yellow-200">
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
          <h2 className="text-4xl font-bold text-white mb-6">{vipPassData.cta}</h2>
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-center text-white mb-2">
              <AlertCircle className="w-6 h-6 mr-2" />
              <p className="text-lg font-semibold">{vipPassData.urgency}</p>
            </div>
          </div>
          <Button
            onClick={() => setIsBookingOpen(true)}
            className="bg-white text-yellow-600 hover:bg-yellow-50 px-12 py-6 text-xl font-bold shadow-2xl hover:shadow-3xl transition-all"
          >
            <Calendar className="w-6 h-6 mr-3" />
            Get Your VIP Pass Now
          </Button>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        passType="vip-pass"
      />
    </div>
  );
};

export default VIPPass;