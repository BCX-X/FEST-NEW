import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import type { Page } from '../App';

interface EventsSectionProps {
  onNavigate: (page: Page) => void;
  fullPage?: boolean;
}

export function EventsSection({ onNavigate, fullPage = false }: EventsSectionProps) {
  const events = [
    {
      id: 1,
      title: 'Engineering Innovation Week 2026',
      date: '2026-02-15',
      time: '9:00 AM - 5:00 PM',
      location: 'FEST Building, Main Hall',
      department: 'All Departments',
      attendees: 250,
      description: 'Annual week-long celebration of engineering innovation featuring workshops, competitions, and industry talks.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      category: 'Conference',
    },
    {
      id: 2,
      title: 'Robotics Workshop Series',
      date: '2026-01-20',
      time: '2:00 PM - 5:00 PM',
      location: 'Mechanical Engineering Lab',
      department: 'Mechanical & Automotive Engineering',
      attendees: 50,
      description: 'Hands-on workshop covering robot design, programming, and automation.',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
      category: 'Workshop',
    },
    {
      id: 3,
      title: 'Sustainable Agriculture Seminar',
      date: '2026-01-25',
      time: '10:00 AM - 2:00 PM',
      location: 'Biotechnology Research Center',
      department: 'Biotechnology & Agricultural Science',
      attendees: 80,
      description: 'Exploring modern sustainable farming techniques and biotechnology applications.',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800',
      category: 'Seminar',
    },
    {
      id: 4,
      title: 'Hackathon 2026: Code for Change',
      date: '2026-02-01',
      time: '8:00 AM - 8:00 PM',
      location: 'Computing Lab',
      department: 'Computing & Software Engineering',
      attendees: 120,
      description: '24-hour coding competition focused on developing solutions for social impact.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
      category: 'Competition',
    },
    {
      id: 5,
      title: 'Civil Engineering Site Visit',
      date: '2026-01-28',
      time: '8:00 AM - 4:00 PM',
      location: 'MRT Construction Site',
      department: 'Civil Engineering & Construction',
      attendees: 40,
      description: 'Field trip to observe ongoing infrastructure projects and construction management.',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
      category: 'Field Trip',
    },
    {
      id: 6,
      title: 'Electronics Design Competition',
      date: '2026-02-10',
      time: '9:00 AM - 6:00 PM',
      location: 'Electrical Engineering Lab',
      department: 'Electrical & Electronics Engineering',
      attendees: 75,
      description: 'Student competition showcasing innovative electronic circuit designs and prototypes.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
      category: 'Competition',
    },
  ];

  const displayEvents = fullPage ? events : events.slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
        <h2>Events & Activities</h2>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => onNavigate('calendar')}
            className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">Calendar View</span>
            <span className="sm:hidden">Calendar</span>
          </button>
          {!fullPage && (
            <button
              onClick={() => onNavigate('events')}
              className="bg-[#1e3a8a] text-white px-6 py-2 rounded-lg hover:bg-[#1e40af] transition-colors flex items-center gap-2"
            >
              <span className="hidden sm:inline">View All Events</span>
              <span className="sm:hidden">View All</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayEvents.map((event) => (
          <div key={event.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative h-48 overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-[#1e3a8a] text-white px-3 py-1 rounded-full text-xs">
                {event.category}
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="mb-2 line-clamp-2">{event.title}</h3>
              
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{new Date(event.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{event.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 flex-shrink-0" />
                  <span>{event.attendees} participants</span>
                </div>
              </div>

              <p className="text-sm text-gray-700 line-clamp-2 mb-4">
                {event.description}
              </p>

              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs text-[#1e3a8a] bg-blue-50 px-3 py-1 rounded-full truncate max-w-[200px]">
                  {event.department}
                </span>
                <button className="text-[#1e3a8a] hover:text-[#1e40af] text-sm whitespace-nowrap">
                  Learn More →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}