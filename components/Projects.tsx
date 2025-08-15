import React from 'react';

const Projects = () => {
  return (
    <section id="portfolio" className="py-20 bg-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Featured Projects / ผลงานเด่น</h2>
        </div>
        <div className="flex flex-wrap -mx-4">

          {/* Project 1 */}
          <div className="w-full md:w-1/3 px-4 mb-8">
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg h-full">
              <h3 className="text-2xl font-bold mb-2">โครงการวิจัยและพัฒนาระบบ RPA สำหรับร้านยา</h3>
              <h4 className="text-xl font-semibold mb-4 text-gray-300">RPA R&D Project for Community Pharmacies</h4>
              <p className="text-gray-400 mb-2">
                ออกแบบและพัฒนา Bot อัตโนมัติเพื่อช่วยจัดการงานเอกสาร งานสต็อก และการรายงานข้อมูล ช่วยลดเวลาทำงานซ้ำซ้อนของเภสัชกรได้กว่า 70%
              </p>
              <p className="text-gray-400 italic text-sm">
                Designed and developed automated bots to manage documentation, inventory, and reporting, reducing pharmacists' repetitive tasks by over 70%.
              </p>
            </div>
          </div>

          {/* Project 2 */}
          <div className="w-full md:w-1/3 px-4 mb-8">
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg h-full">
              <h3 className="text-2xl font-bold mb-2">แพลตฟอร์ม E-Learning "Pharm Connection Academy"</h3>
              <h4 className="text-xl font-semibold mb-4 text-gray-300">"Pharm Connection Academy" E-Learning Platform</h4>
              <p className="text-gray-400 mb-2">
                ริเริ่มและบริหารแพลตฟอร์มการเรียนรู้ต่อเนื่องสำหรับเภสัชกร มีผู้ใช้งานแล้วกว่าหลายพันคนทั่วประเทศ
              </p>
              <p className="text-gray-400 italic text-sm">
                Initiated and managed a continuous professional development platform for pharmacists, now serving thousands of users nationwide.
              </p>
            </div>
          </div>

          {/* Project 3 */}
          <div className="w-full md:w-1/3 px-4 mb-8">
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg h-full">
              <h3 className="text-2xl font-bold mb-2">ที่ปรึกษาด้านกลยุทธ์การตลาดดิจิทัล</h3>
              <h4 className="text-xl font-semibold mb-4 text-gray-300">Digital Marketing Strategy Consultant</h4>
              <p className="text-gray-400 mb-2">
                วางแผนและให้คำปรึกษาแก่บริษัทผลิตภัณฑ์สุขภาพชั้นนำในการเปิดตัวผลิตภัณฑ์ใหม่ผ่านช่องทางดิจิทัล ประสบความสำเร็จในการสร้างการรับรู้และยอดขาย
              </p>
              <p className="text-gray-400 italic text-sm">
                Advised a leading healthcare company on their new product launch via digital channels, successfully driving brand awareness and sales.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
