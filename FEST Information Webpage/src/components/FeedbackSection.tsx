import { Download, FileText, MessageSquare } from 'lucide-react';

export function FeedbackSection() {
  const feedbackForms = [
    {
      id: 1,
      title: 'Event Feedback Form',
      description: 'Share your thoughts about recent FEST events and activities',
      fileType: 'PDF',
      downloadUrl: '#',
    },
    {
      id: 2,
      title: 'Programme Evaluation Survey',
      description: 'Help us improve our academic programmes',
      fileType: 'PDF',
      downloadUrl: '#',
    },
    {
      id: 3,
      title: 'Facility Feedback Form',
      description: 'Provide feedback on our laboratories and facilities',
      fileType: 'PDF',
      downloadUrl: '#',
    },
    {
      id: 4,
      title: 'General Suggestion Form',
      description: 'Share your ideas and suggestions for FEST improvement',
      fileType: 'PDF',
      downloadUrl: '#',
    },
  ];

  const handleDownload = (formTitle: string) => {
    // In a real application, this would trigger an actual file download
    alert(`Downloading: ${formTitle}\n\nNote: This is a demo. In production, this would download the actual PDF form.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-8">
        <h1 className="mb-4">Feedback & Surveys</h1>
        <p className="text-gray-600">
          Download feedback forms and surveys to share your thoughts and help us improve. 
          Please submit completed forms to your department office or email to fest@klust.edu.my
        </p>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
        <div className="flex items-start gap-4">
          <MessageSquare className="w-6 h-6 text-[#1e3a8a] flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-[#1e3a8a] mb-2">How to Submit Feedback</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>1. Download the appropriate feedback form below</li>
              <li>2. Fill out the form completely</li>
              <li>3. Submit to your department office or email to: <strong>fest@klust.edu.my</strong></li>
              <li>4. You can also drop off physical forms at the FEST Dean's Office</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Feedback Forms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {feedbackForms.map((form) => (
          <div key={form.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-[#1e3a8a]/10 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-[#1e3a8a]" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2">{form.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{form.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {form.fileType} Format
                  </span>
                  <button
                    onClick={() => handleDownload(form.title)}
                    className="bg-[#1e3a8a] text-white px-4 py-2 rounded-lg hover:bg-[#1e40af] transition-colors flex items-center gap-2 text-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Contact Information */}
      <div className="mt-12 bg-white rounded-xl shadow-md p-8">
        <h2 className="mb-6">Need Help?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="mb-4">Contact Information</h3>
            <div className="space-y-3 text-gray-600">
              <p>
                <strong>Email:</strong> fest@klust.edu.my
              </p>
              <p>
                <strong>Phone:</strong> +60 3-XXXX-XXXX
              </p>
              <p>
                <strong>Office Hours:</strong><br />
                Monday - Friday: 8:00 AM - 5:00 PM<br />
                Saturday: 8:00 AM - 1:00 PM
              </p>
            </div>
          </div>
          
          <div>
            <h3 className="mb-4">Office Location</h3>
            <p className="text-gray-600 mb-4">
              FEST Dean's Office<br />
              Faculty of Engineering, Science and Technology<br />
              Kuala Lumpur University of Science and Technology<br />
              Kuala Lumpur, Malaysia
            </p>
          </div>
        </div>
      </div>

      {/* Additional Note */}
      <div className="mt-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="mb-3">Important Notes</h3>
        <ul className="text-sm text-gray-600 space-y-2">
          <li>• All feedback is anonymous unless you choose to provide your contact information</li>
          <li>• We review all feedback submissions and use them to improve our programmes and services</li>
          <li>• For urgent matters, please contact your department directly</li>
          <li>• Completed forms can be submitted in person, by email, or through department offices</li>
        </ul>
      </div>
    </div>
  );
}
