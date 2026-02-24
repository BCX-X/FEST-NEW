import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { DepartmentCards } from "./components/DepartmentCards";
import { EventsSection } from "./components/EventsSection";
import { MediaGallery } from "./components/MediaGallery";
import { FeedbackSection } from "./components/FeedbackSection";
import { Footer } from "./components/Footer";
import { DepartmentPage } from "./components/DepartmentPage";
import { EventCalendar } from "./components/EventCalendar";

export type Department =
  | "civil"
  | "electrical"
  | "mechanical"
  | "computing"
  | "biotechnology";

export type Page =
  | "home"
  | "about"
  | "departments"
  | "programmes"
  | "announcements"
  | "events"
  | "calendar"
  | "feedback"
  | "contact"
  | "gallery";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedDepartment, setSelectedDepartment] =
    useState<Department | null>(null);

  const handleDepartmentClick = (dept: Department) => {
    setSelectedDepartment(dept);
    setCurrentPage("departments");
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    if (page !== "departments") {
      setSelectedDepartment(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {currentPage === "home" && (
        <>
          <Hero onNavigate={handleNavigate} />
          <DepartmentCards
            onDepartmentClick={handleDepartmentClick}
            onNavigate={handleNavigate}
          />
          <EventsSection onNavigate={handleNavigate} />
        </>
      )}

      {currentPage === "departments" && !selectedDepartment && (
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="mb-4">Our Departments</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The Faculty of Engineering, Science & Technology comprises five dynamic departments, 
              each committed to excellence in education and research.
            </p>
          </div>
          <DepartmentCards
            onDepartmentClick={handleDepartmentClick}
            onNavigate={handleNavigate}
          />
        </div>
      )}

      {currentPage === "departments" && selectedDepartment && (
        <DepartmentPage
          department={selectedDepartment}
          onBack={() => handleNavigate("departments")}
        />
      )}

      {currentPage === "events" && (
        <EventsSection onNavigate={handleNavigate} fullPage />
      )}

      {currentPage === "calendar" && <EventCalendar />}

      {currentPage === "gallery" && <MediaGallery fullPage />}

      {currentPage === "feedback" && <FeedbackSection />}

      {currentPage === "about" && (
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h1 className="mb-8">About FEST</h1>
          <div className="space-y-8">
            {/* Overview Section */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="mb-6">Overview of Faculty</h2>
              
              <div className="mb-6">
                <h3 className="mb-4">Faculty Introduction</h3>
                <p className="italic text-lg text-blue-600 mb-4">
                  Be the Engineer, Scientist and Technologist of tomorrow
                </p>
              </div>

              <div className="space-y-4 text-gray-700">
                <p>
                  The Faculty of Engineering, Science & Technology (FEST) was among the first faculties 
                  established in KLUST. The strong industry linkages and the rich history of the university 
                  enabled us to groom future engineers, scientists, and technologist to be successful 
                  technopreneurs. The FEST is committed to excellence and continuously striving for improvement 
                  that makes it one of the more reputable faculties in Malaysia. Our programmes have been 
                  carefully designed to encourage and nurture important aspects such as innovation, independence, 
                  critical thinking and working towards producing graduates who are both skilled and respected 
                  professionals within their chosen field.
                </p>
                <p>
                  The optional courses are carefully chosen to complement the core curriculum and are designed 
                  to develop communication skills, stimulate creativity and originality which will help students 
                  to embrace global perspectives and cultural diversity. These courses are also designed to 
                  enhance the programme of study, and most importantly, to cultivate the intellectual curiosity 
                  required to be an active lifelong learner.
                </p>
              </div>
            </div>

            {/* Vision Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow-md p-8">
              <h2 className="mb-4">Vision</h2>
              <p className="text-lg">
                To establish the Faculty of Engineering, Science & Technology (FEST) as a premier 
                infrastructure engineering, science and technology faculty of outstanding academic, 
                and research excellence.
              </p>
            </div>

            {/* Mission Section */}
            <div className="bg-gradient-to-r from-green-600 to-green-800 text-white rounded-lg shadow-md p-8">
              <h2 className="mb-4">Mission</h2>
              <p className="text-lg">
                Deliver the highest quality of engineering, science and technology education that 
                promotes excellence and innovation, ethical practices, responsibility towards society, 
                and encourages entrepreneurship spirit in order to produce professionals with global 
                competitiveness to meet the needs of the society and environment.
              </p>
            </div>
          </div>
        </div>
      )}

      {currentPage === "programmes" && (
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h1 className="mb-8">Academic Programmes</h1>
          <div className="bg-white rounded-lg shadow-md p-8">
            <p className="mb-6">
              FEST offers a wide range of undergraduate and
              postgraduate programmes across our five
              departments. Each programme is designed to meet
              industry needs and prepare students for successful
              careers.
            </p>
            <div className="space-y-6">
              <div>
                <h3 className="mb-2">
                  Undergraduate Programmes
                </h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Bachelor of Civil Engineering</li>
                  <li>
                    Bachelor of Electrical & Electronics
                    Engineering
                  </li>
                  <li>Bachelor of Mechanical Engineering</li>
                  <li>Bachelor of Computer Science</li>
                  <li>Bachelor of Biotechnology</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-2">
                  Postgraduate Programmes
                </h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>
                    Master of Engineering (various
                    specializations)
                  </li>
                  <li>
                    Master of Science (various specializations)
                  </li>
                  <li>
                    PhD programmes in Engineering and Science
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === "announcements" && (
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h1 className="mb-8">Announcements</h1>
          <div className="space-y-4">
            {[
              {
                date: "2026-01-10",
                title:
                  "Engineering Innovation Week Registration Now Open",
                content:
                  "Register for our annual Engineering Innovation Week featuring workshops, competitions, and industry talks.",
              },
              {
                date: "2026-01-08",
                title: "Research Symposium 2026",
                content:
                  "Submit your research papers for the upcoming FEST Research Symposium by January 31, 2026.",
              },
              {
                date: "2026-01-05",
                title: "Guest Lecture Series",
                content:
                  "Join us for our monthly guest lecture series featuring industry leaders and academic experts.",
              },
            ].map((announcement, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <div className="text-sm text-gray-500 mb-2">
                  {announcement.date}
                </div>
                <h3 className="mb-2">{announcement.title}</h3>
                <p>{announcement.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {currentPage === "contact" && (
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h1 className="mb-8">Contact Us</h1>
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="mb-4">
                  Faculty of Engineering, Science and Technology
                </h3>
                <div className="space-y-3">
                  <p>
                    <strong>Address:</strong>
                    <br />
                    Kuala Lumpur University of Science and
                    Technology
                    <br />
                    Kuala Lumpur, Malaysia
                  </p>
                  <p>
                    <strong>Email:</strong>
                    <br />
                    fest@klust.edu.my
                  </p>
                  <p>
                    <strong>Phone:</strong>
                    <br />
                    +60 3-XXXX-XXXX
                  </p>
                </div>
              </div>
              <div>
                <h3 className="mb-4">Office Hours</h3>
                <p className="mb-4">
                  Monday - Friday: 8:00 AM - 5:00 PM
                  <br />
                  Saturday: 8:00 AM - 1:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}