import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">About Me / เกี่ยวกับผม</h2>
        </div>
        <div className="flex flex-wrap -mx-4">

          {/* Thai Content */}
          <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
            <div className="bg-white p-6 rounded-lg shadow-lg h-full">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">เกี่ยวกับผม</h3>
              <p className="text-gray-700 leading-relaxed">
                ด้วยรากฐานที่มั่นคงในวิชาชีพเภสัชกรรม ผมได้ต่อยอดสู่โลกของการบริหารธุรกิจเพื่อมองภาพระบบสาธารณสุขในมุมที่กว้างขึ้น แต่ความหลงใหลที่แท้จริงของผมคือการนำศักยภาพของเทคโนโลยีมาประยุกต์ใช้เพื่อแก้ปัญหาที่ซับซ้อนและเพิ่มประสิทธิภาพในวงการสุขภาพ
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                ปัจจุบัน ผมกำลังทำการวิจัยในระดับปริญญาเอก สาขาเทคโนโลยีสารสนเทศ โดยมุ่งเน้นที่การใช้เทคโนโลยี Robotic Process Automation (RPA) เพื่อปฏิวัติกระบวนการทำงานในร้านยาและโรงพยาบาล พร้อมกันนั้น ในฐานะ CEO ของ Pharm Connection ผมได้นำทีมสร้างสรรค์แพลตฟอร์มการเรียนรู้ออนไลน์และให้บริการที่ปรึกษา เพื่อยกระดับความรู้และศักยภาพของบุคลากรทางการแพทย์
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                เป้าหมายของผมชัดเจน คือการเป็นส่วนหนึ่งในการสร้างสรรค์นวัตกรรมที่สามารถยกระดับคุณภาพการให้บริการทางสุขภาพ ทำให้บุคลากรทำงานได้ง่ายขึ้น และส่งมอบผลลัพธ์ที่ดีที่สุดแก่ผู้ป่วย
              </p>
            </div>
          </div>

          {/* English Content */}
          <div className="w-full lg:w-1/2 px-4">
            <div className="bg-white p-6 rounded-lg shadow-lg h-full">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">About Me</h3>
              <p className="text-gray-700 leading-relaxed">
                With a strong foundation in the pharmacy profession, I expanded into the world of business administration to gain a broader perspective on the healthcare ecosystem. However, my true passion lies in harnessing the potential of technology to solve complex problems and drive efficiency in healthcare.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                Currently, I am pursuing a Ph.D. in Information Technology, focusing my research on using Robotic Process Automation (RPA) to revolutionize pharmacy and hospital operations. As the CEO of Pharm Connection, I lead a dedicated team in creating online learning platforms and providing strategic consulting to empower healthcare professionals.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                My goal is to create meaningful innovations that enhance the quality of healthcare services, simplify the work of medical personnel, and ultimately deliver better outcomes for patients.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
