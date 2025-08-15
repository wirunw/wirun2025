import React from 'react';

const Roles = () => {
  return (
    <section id="roles" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Current Roles / บทบาทปัจจุบัน</h2>
        </div>
        <div className="space-y-8">

          {/* Role 1 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900">Ph.D. Candidate | Information Technology</h3>
            <h4 className="text-xl text-gray-700">นักศึกษาปริญญาเอก | สาขาเทคโนโลยีสารสนเทศ</h4>
            <p className="text-gray-600 mt-2">วิทยาลัยวิศวกรรมศาสตร์และเทคโนโลยี (อยู่ระหว่างศึกษา)</p>
            <p className="italic mt-2">Research: การประยุกต์ใช้ RPA เพื่อเพิ่มประสิทธิภาพและลดข้อผิดพลาดในกระบวนการทำงานของเภสัชกร</p>
            <p className="italic text-sm text-gray-500">Research Focus: Applying RPA to enhance efficiency and reduce errors in pharmacy workflows.</p>
          </div>

          {/* Role 2 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900">Chief Executive Officer | Pharm Connection Co., Ltd.</h3>
            <h4 className="text-xl text-gray-700">ประธานเจ้าหน้าที่บริหาร (CEO) | บริษัท ฟาร์ม คอนเนคชั่น จำกัด</h4>
            <p className="text-gray-600 mt-2">ผู้ก่อตั้งบริษัทที่ปรึกษาและพัฒนาแพลตฟอร์มการเรียนรู้ออนไลน์สำหรับบุคลากรทางการแพทย์</p>
            <p className="italic text-sm text-gray-500">Founder of a consulting firm and online learning platform for healthcare professionals.</p>
          </div>

          {/* Role 3 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900">Board Member | Professional Associations</h3>
            <h4 className="text-xl text-gray-700">กรรมการ | สมาคมวิชาชีพ</h4>
            <ul className="list-disc list-inside mt-2 text-gray-600">
              <li>กรรมการสมาคมเภสัชกรรมการตลาด (ประเทศไทย) / Board Member, Marketing Pharmacist Association (Thailand)</li>
              <li>กรรมการเภสัชกรรมสมาคมแห่งประเทศไทยในพระบรมราชูปถัมภ์ / Board Member, The Pharmaceutical Association of Thailand under Royal Patronage</li>
              <li>สมาชิกก่อตั้งวิทยาลัยการบริหารเภสัชกิจแห่งประเทศไทย สภาเภสัชกรรม / Founding Member, College of Pharmacy Administration of Thailand</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Roles;
