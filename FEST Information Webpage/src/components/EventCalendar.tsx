import { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Filter } from 'lucide-react';

export function EventCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // January 2026
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');

  const events = [
    { date: '2026-01-20', title: 'Robotics Workshop', department: 'mechanical' },
    { date: '2026-01-25', title: 'Sustainable Agriculture Seminar', department: 'biotechnology' },
    { date: '2026-01-28', title: 'Civil Engineering Site Visit', department: 'civil' },
    { date: '2026-02-01', title: 'Hackathon 2026', department: 'computing' },
    { date: '2026-02-05', title: 'Structural Design Workshop', department: 'civil' },
    { date: '2026-02-08', title: 'Biotechnology Research Symposium', department: 'biotechnology' },
    { date: '2026-02-10', title: 'Electronics Design Competition', department: 'electrical' },
    { date: '2026-02-15', title: 'Engineering Innovation Week', department: 'all' },
    { date: '2026-02-18', title: 'Power Systems Seminar', department: 'electrical' },
    { date: '2026-02-22', title: 'Automotive Innovation Expo', department: 'mechanical' },
  ];

  const departments = [
    { id: 'all', name: 'All Departments', color: '#1e3a8a' },
    { id: 'civil', name: 'Civil Engineering', color: '#1e3a8a' },
    { id: 'electrical', name: 'Electrical & Electronics', color: '#0ea5e9' },
    { id: 'mechanical', name: 'Mechanical & Automotive', color: '#0891b2' },
    { id: 'computing', name: 'Computing & Software', color: '#06b6d4' },
    { id: 'biotechnology', name: 'Biotechnology & Agricultural', color: '#14b8a6' },
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

  const getEventsForDate = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(event => 
      event.date === dateStr && 
      (selectedDepartment === 'all' || event.department === selectedDepartment || event.department === 'all')
    );
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-8">
        <h1 className="mb-4">Event Calendar</h1>
        <p className="text-gray-600">View all upcoming events and activities across FEST departments</p>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h3>Filter by Department</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {departments.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setSelectedDepartment(dept.id)}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedDepartment === dept.id
                  ? 'text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              style={selectedDepartment === dept.id ? { backgroundColor: dept.color } : {}}
            >
              {dept.name}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        {/* Calendar Header */}
        <div className="bg-[#1e3a8a] text-white p-6">
          <div className="flex items-center justify-between">
            <button
              onClick={previousMonth}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3">
              <CalendarIcon className="w-6 h-6" />
              <h2 className="text-white">{monthName}</h2>
            </div>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="p-6">
          {/* Day Names */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center text-sm text-gray-600 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty cells for days before month starts */}
            {Array.from({ length: startingDayOfWeek }).map((_, index) => (
              <div key={`empty-${index}`} className="aspect-square" />
            ))}

            {/* Days of the month */}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;
              const dayEvents = getEventsForDate(day);
              const hasEvents = dayEvents.length > 0;

              return (
                <div
                  key={day}
                  className={`aspect-square border rounded-lg p-2 ${
                    hasEvents ? 'bg-blue-50 border-[#1e3a8a]' : 'border-gray-200'
                  } hover:shadow-md transition-shadow`}
                >
                  <div className={`text-sm mb-1 ${hasEvents ? 'text-[#1e3a8a]' : 'text-gray-700'}`}>
                    {day}
                  </div>
                  {hasEvents && (
                    <div className="space-y-1">
                      {dayEvents.slice(0, 2).map((event, idx) => (
                        <div
                          key={idx}
                          className="text-xs bg-[#1e3a8a] text-white px-1 py-0.5 rounded truncate"
                          title={event.title}
                        >
                          {event.title}
                        </div>
                      ))}
                      {dayEvents.length > 2 && (
                        <div className="text-xs text-gray-600">
                          +{dayEvents.length - 2} more
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Event List */}
      <div className="mt-8 bg-white rounded-xl shadow-md p-6">
        <h2 className="mb-6">Upcoming Events This Month</h2>
        <div className="space-y-4">
          {events
            .filter(event => {
              const eventDate = new Date(event.date);
              return (
                eventDate.getMonth() === currentDate.getMonth() &&
                eventDate.getFullYear() === currentDate.getFullYear() &&
                (selectedDepartment === 'all' || event.department === selectedDepartment || event.department === 'all')
              );
            })
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
            .map((event, index) => {
              const dept = departments.find(d => d.id === event.department);
              return (
                <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div 
                    className="w-16 h-16 rounded-lg flex flex-col items-center justify-center text-white"
                    style={{ backgroundColor: dept?.color || '#1e3a8a' }}
                  >
                    <div className="text-xs">
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                    </div>
                    <div className="text-2xl">
                      {new Date(event.date).getDate()}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1">{event.title}</h3>
                    <p className="text-sm text-gray-600">{dept?.name || 'All Departments'}</p>
                  </div>
                  <button className="text-[#1e3a8a] hover:text-[#1e40af] text-sm">
                    View Details →
                  </button>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
