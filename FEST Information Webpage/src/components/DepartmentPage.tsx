import { ArrowLeft, Users, Calendar as CalendarIcon, Award, BookOpen } from 'lucide-react';
import type { Department } from '../App';

interface DepartmentPageProps {
  department: Department;
  onBack: () => void;
}

export function DepartmentPage({ department, onBack }: DepartmentPageProps) {
  const departmentData = {
    civil: {
      name: 'Department of Civil Engineering & Construction',
      color: 'bg-[#1e3a8a]',
      description: 'The Department of Civil Engineering & Construction focuses on developing innovative solutions for infrastructure development, sustainable construction, and urban planning.',
      head: 'Prof. Dr. Ahmad bin Hassan',
      staff: 15,
      students: 320,
      programs: ['Bachelor of Civil Engineering', 'Master in Structural Engineering', 'PhD in Construction Management'],
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200',
      achievements: [
        'Winner of National Infrastructure Design Competition 2025',
        'Published 45+ research papers in 2025',
        'Partnership with 10+ leading construction firms',
      ],
      upcomingEvents: [
        { title: 'Civil Engineering Site Visit', date: '2026-01-28' },
        { title: 'Structural Design Workshop', date: '2026-02-05' },
      ],
    },
    electrical: {
      name: 'Department of Electrical & Electronics Engineering',
      color: 'bg-[#0ea5e9]',
      description: 'Dedicated to advancing knowledge in electrical systems, power engineering, electronics, and telecommunications.',
      head: 'Assoc. Prof. Dr. Sarah Lee',
      staff: 18,
      students: 380,
      programs: ['Bachelor of Electrical Engineering', 'Bachelor of Electronics Engineering', 'Master in Power Systems'],
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200',
      achievements: [
        'Developed smart grid solution for local utilities',
        'Received RM2.5M research grant for renewable energy',
        '95% graduate employment rate',
      ],
      upcomingEvents: [
        { title: 'Electronics Design Competition', date: '2026-02-10' },
        { title: 'Power Systems Seminar', date: '2026-02-18' },
      ],
    },
    mechanical: {
      name: 'Department of Mechanical & Automotive Engineering',
      color: 'bg-[#0891b2]',
      description: 'Leading innovation in mechanical systems, automotive technology, and manufacturing engineering.',
      head: 'Prof. Ir. Michael Wong',
      staff: 16,
      students: 350,
      programs: ['Bachelor of Mechanical Engineering', 'Bachelor of Automotive Engineering', 'Master in Manufacturing'],
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200',
      achievements: [
        'Formula Student team ranked Top 5 in Asia',
        'Industry collaboration with major automotive companies',
        'State-of-the-art CAD/CAM facilities',
      ],
      upcomingEvents: [
        { title: 'Robotics Workshop Series', date: '2026-01-20' },
        { title: 'Automotive Innovation Expo', date: '2026-02-22' },
      ],
    },
    computing: {
      name: 'Department of Computing & Software Engineering',
      color: 'bg-[#06b6d4]',
      description: 'Driving digital transformation through cutting-edge software development, AI, cybersecurity, and data science.',
      head: 'Dr. Jennifer Tan',
      staff: 20,
      students: 450,
      programs: ['Bachelor of Computer Science', 'Bachelor of Software Engineering', 'Master in Artificial Intelligence'],
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200',
      achievements: [
        'Students won 3 international hackathons in 2025',
        'Launched AI Research Center',
        'Partnership with global tech companies',
      ],
      upcomingEvents: [
        { title: 'Hackathon 2026: Code for Change', date: '2026-02-01' },
        { title: 'AI & Machine Learning Workshop', date: '2026-02-15' },
      ],
    },
    biotechnology: {
      name: 'Department of Biotechnology & Agricultural Science',
      color: 'bg-[#14b8a6]',
      description: 'Pioneering sustainable solutions in biotechnology, agricultural science, and environmental management.',
      head: 'Prof. Dr. Siti Aminah',
      staff: 14,
      students: 280,
      programs: ['Bachelor of Biotechnology', 'Bachelor of Agricultural Science', 'Master in Environmental Science'],
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200',
      achievements: [
        'Breakthrough in drought-resistant crop research',
        'Collaboration with Ministry of Agriculture',
        'Green campus initiative leader',
      ],
      upcomingEvents: [
        { title: 'Sustainable Agriculture Seminar', date: '2026-01-25' },
        { title: 'Biotechnology Research Symposium', date: '2026-02-08' },
      ],
    },
  };

  const data = departmentData[department];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className={`${data.color} text-white relative overflow-hidden`}>
        <div className="max-w-7xl mx-auto px-4 py-16">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
          
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-white mb-4">{data.name}</h1>
              <p className="text-white/90 text-lg mb-6">
                {data.description}
              </p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white/10 rounded-lg p-4">
                  <Users className="w-6 h-6 mb-2" />
                  <div className="text-2xl mb-1">{data.students}</div>
                  <div className="text-white/80 text-sm">Students</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <Users className="w-6 h-6 mb-2" />
                  <div className="text-2xl mb-1">{data.staff}</div>
                  <div className="text-white/80 text-sm">Staff</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <BookOpen className="w-6 h-6 mb-2" />
                  <div className="text-2xl mb-1">{data.programs.length}</div>
                  <div className="text-white/80 text-sm">Programs</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src={data.image}
                alt={data.name}
                className="rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Programs */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="mb-6">Academic Programmes</h2>
              <div className="space-y-3">
                {data.programs.map((program, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <BookOpen className="w-5 h-5 text-[#1e3a8a]" />
                    <span>{program}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="mb-6">Key Achievements</h2>
              <div className="space-y-4">
                {data.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-[#14b8a6] mt-1 flex-shrink-0" />
                    <p>{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Department Head */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="mb-4">Department Head</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <p className="text-gray-900">{data.head}</p>
                  <p className="text-sm text-gray-600">Head of Department</p>
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="mb-4">Upcoming Events</h3>
              <div className="space-y-4">
                {data.upcomingEvents.map((event, index) => (
                  <div key={index} className="border-l-4 border-[#1e3a8a] pl-4 py-2">
                    <p className="mb-1">{event.title}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="mb-4">Contact Department</h3>
              <button className="w-full bg-[#1e3a8a] text-white py-3 rounded-lg hover:bg-[#1e40af] transition-colors">
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
