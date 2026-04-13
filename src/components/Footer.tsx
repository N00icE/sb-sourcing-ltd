import { Facebook, Twitter, Youtube, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <div className="flex items-center">
                <span className="text-2xl font-bold text-blue-500">SB</span>
                <span className="text-2xl font-bold text-white ml-1">SOURCING</span>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              SB Sourcing LTD are delighted to introduce SB Sourcing As a 100% export oriented suppliers and marketing/merchandising office for all kinds of readymade garments.
            </p>
            <Link 
              to="/company-profile" 
              className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all"
            >
              Read More
            </Link>
          </div>

          {/* Social & Hours */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-6">Social Network</h3>
              <div className="flex gap-4">
                {[Facebook, Twitter, Youtube, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Clock size={20} className="text-blue-500" />
                Open Hours:
              </h3>
              <p className="text-gray-400">
                Sunday to Friday:<br />
                9.00 am to 6.00 pm
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-6">Official Address</h3>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <MapPin className="text-blue-500 shrink-0" size={24} />
                <span>Plot-45, Suite-16/B, Navana Tower, Gulshan-1, Gulshan PS, Dhaka-1212, Bangladesh.</span>
              </li>
              <li className="flex gap-4">
                <Phone className="text-blue-500 shrink-0" size={24} />
                <span>01997408839, 01731940227</span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-blue-500 shrink-0" size={24} />
                <span>info@sbsourcingltd.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© 2025 SB Sourcing LTD. All rights reserved.</p>
          <p>Developed by <a href="#" className="text-blue-500 hover:underline">Access InfoTech Ltd.</a></p>
        </div>
      </div>
    </footer>
  );
}
