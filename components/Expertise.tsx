import React from 'react';

const Expertise = () => {
  return (
    <section id="expertise" className="py-20 bg-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Key Expertise / ความเชี่ยวชาญ</h2>
        </div>
        <div className="flex flex-wrap -mx-4">

          {/* Healthcare & Pharmacy */}
          <div className="w-full md:w-1/3 px-4 mb-8">
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg h-full">
              <h3 className="text-2xl font-bold mb-4">Healthcare & Pharmacy</h3>
              <ul className="list-disc list-inside">
                <li>การบริหารเภสัชกิจ / Pharmacy Administration</li>
                <li>การตลาดเภสัชภัณฑ์ / Pharmaceutical Marketing</li>
                <li>เภสัชสารสนเทศ / Pharmacy Informatics</li>
                <li>Digital Health</li>
              </ul>
            </div>
          </div>

          {/* Technology & Innovation */}
          <div className="w-full md:w-1/3 px-4 mb-8">
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg h-full">
              <h3 className="text-2xl font-bold mb-4">Technology & Innovation</h3>
              <ul className="list-disc list-inside">
                <li>Robotic Process Automation (RPA)</li>
                <li>AI in Healthcare</li>
                <li>Process Automation Strategy</li>
                <li>IT Project Management</li>
              </ul>
            </div>
          </div>

          {/* Business & Management */}
          <div className="w-full md:w-1/3 px-4 mb-8">
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg h-full">
              <h3 className="text-2xl font-bold mb-4">Business & Management</h3>
              <ul className="list-disc list-inside">
                <li>Strategic Consulting</li>
                <li>Business Development</li>
                <li>Online Learning & EdTech</li>
                <li>Medical Writing</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Expertise;
