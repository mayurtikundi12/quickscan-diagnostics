import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle, Heart, MapPin, Phone, Award, Clock, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import BookingModal from '../components/BookingModal';
import { heroData, aboutData, expertiseData, locationData, servicesData } from '../mock';

const Home = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-yellow-50 via-white to-yellow-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  {heroData.title}
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {heroData.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                {heroData.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm border border-yellow-200"
                  >
                    <CheckCircle className="w-5 h-5 text-yellow-500 mr-2" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => setIsBookingOpen(true)}
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Your Scan
                </Button>
                <a href="tel:8008002205">
                  <Button variant="outline" className="px-8 py-6 text-lg border-2 border-yellow-400 text-gray-700 hover:bg-yellow-50">
                    <Phone className="w-5 h-5 mr-2" />
                    Call Us Now
                  </Button>
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-3xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <Heart className="w-24 h-24 text-yellow-500 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">Ultrasound Image Placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive diagnostic solutions with cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicesData.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-yellow-50 to-white p-6 rounded-xl border border-yellow-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Your Baby Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-3xl shadow-xl flex items-center justify-center">
                <div className="text-center">
                  <Heart className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">3D/4D Ultrasound Placeholder</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">{aboutData.title}</h2>
              <p className="text-xl text-gray-700 font-medium">{aboutData.subtitle}</p>
              <p className="text-gray-600 leading-relaxed">
                Experience <span className="font-semibold text-yellow-600">{aboutData.technology}</span> with {aboutData.description.toLowerCase()}
              </p>
              <Button
                onClick={() => setIsBookingOpen(true)}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white px-6 py-3 font-semibold"
              >
                Book 3D/4D Scan
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{expertiseData.title}</h2>
            <p className="text-xl text-gray-600">{expertiseData.subtitle}</p>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-white rounded-3xl shadow-xl p-8 lg:p-12 border border-yellow-100">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-1">
                <div className="w-48 h-48 mx-auto bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-full flex items-center justify-center shadow-lg">
                  <Award className="w-24 h-24 text-yellow-600" />
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">{expertiseData.doctor.name}</h3>
                  <p className="text-lg text-yellow-600 font-semibold">{expertiseData.doctor.title}</p>
                </div>

                <ul className="space-y-3">
                  {expertiseData.doctor.credentials.map((credential, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{credential}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-gray-600 italic border-l-4 border-yellow-400 pl-4">
                  {expertiseData.doctor.assurance}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Passes CTA */}
      <section className="py-20 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Special Pass Programs</h2>
            <p className="text-xl text-yellow-50">Save up to 50% with our exclusive pass programs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-shadow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Pregnancy Pass</h3>
                <div className="bg-yellow-100 px-4 py-2 rounded-full">
                  <span className="text-yellow-700 font-bold">50% OFF</span>
                </div>
              </div>
              <p className="text-gray-600 mb-6">Complete pregnancy care from early stages to delivery with priority slots and digital memories.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-yellow-500 mr-2" />
                  Priority VIP Slots
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-yellow-500 mr-2" />
                  3D/4D Photos & Videos
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-yellow-500 mr-2" />
                  Personalized Support
                </li>
              </ul>
              <Link to="/pregnancy-pass">
                <Button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white py-6 text-lg font-semibold">
                  Learn More
                </Button>
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-shadow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">VIP Pass</h3>
                <div className="bg-yellow-100 px-4 py-2 rounded-full">
                  <span className="text-yellow-700 font-bold">50% OFF</span>
                </div>
              </div>
              <p className="text-gray-600 mb-6">6 months of comprehensive healthcare scans with priority access and free health screening.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-yellow-500 mr-2" />
                  All Scans for 6 Months
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-yellow-500 mr-2" />
                  Priority Appointments
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-yellow-500 mr-2" />
                  Free Health Screening
                </li>
              </ul>
              <Link to="/vip-pass">
                <Button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white py-6 text-lg font-semibold">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-xl text-gray-600">Real experiences from real people</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                location: 'Delhi',
                text: 'The Pregnancy Pass made our journey so comfortable. Priority slots meant no waiting, and seeing our baby in 3D was magical! Dr. Singla and his team are wonderful.',
                rating: 5
              },
              {
                name: 'Rajesh Kumar',
                location: 'South Delhi',
                text: 'The VIP Pass saved me so much money! Got all my family\'s scans done with priority service. The location near AIIMS is super convenient. Highly recommended!',
                rating: 5
              },
              {
                name: 'Anjali Mehta',
                location: 'Gautam Nagar',
                text: 'No more waiting in long queues. The priority slots and digital reports make healthcare so convenient. The staff is caring and professional.',
                rating: 5
              },
              {
                name: 'Amit & Neha',
                location: 'New Delhi',
                text: 'Best decision we made during pregnancy! The 50% discount and personalized care made every visit special. The 3D/4D images are precious memories!',
                rating: 5
              },
              {
                name: 'Vikram Singh',
                location: 'Hauz Khas',
                text: 'The free health screening with VIP Pass detected early signs I wasn\'t aware of. This service literally saved my life! Forever grateful to the team.',
                rating: 5
              },
              {
                name: 'Ritu Verma',
                location: 'Vasant Kunj',
                text: 'Dr. Singla\'s expertise gave us peace of mind throughout the pregnancy. The GE Voluson technology provides crystal-clear images. Exceptional service!',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-yellow-50 to-white p-6 rounded-2xl shadow-lg border border-yellow-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{locationData.title}</h2>
            <p className="text-xl text-gray-600">{locationData.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-yellow-50 to-white p-6 rounded-xl border border-yellow-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <MapPin className="w-6 h-6 text-yellow-500 mr-2" />
                  Address
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {locationData.address.line1}<br />
                  {locationData.address.line2}<br />
                  {locationData.address.line3}
                </p>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-white p-6 rounded-xl border border-yellow-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Directions</h3>
                {locationData.directions.map((direction, index) => (
                  <p key={index} className="text-gray-700 mb-2">
                    • {direction}
                  </p>
                ))}
              </div>

              <div className="flex gap-4">
                <a href={`tel:${locationData.contact.phone}`} className="flex-1">
                  <Button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white py-6 font-semibold">
                    <Phone className="w-5 h-5 mr-2" />
                    {locationData.contact.phone}
                  </Button>
                </a>
              </div>
            </div>

            <div className="aspect-square bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-3xl shadow-xl flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-24 h-24 text-yellow-500 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Map Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
};

export default Home;