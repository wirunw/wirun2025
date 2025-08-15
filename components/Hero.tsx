import React from 'react';
import Image from 'next/image';

const Hero = () => {
  return (
    <section id="hero" className="bg-gray-800 text-white text-center py-20">
      <div className="container mx-auto">
        <Image
          src="/wirun_p.jpg"
          alt="Wirun Wetsiri Profile Picture"
          width={192}
          height={192}
          className="rounded-full mx-auto mb-6"
          priority
        />
        
        <div className="lg:flex lg:justify-center lg:items-start lg:space-x-12">
            {/* Thai Content */}
            <div className="lg:w-1/2 px-4">
                <h1 className="text-4xl font-bold">ภก.วิรุณ เวชศิริ (Wirun Wetsiri)</h1>
                <p className="text-xl mt-4">เภสัชกรนักนวัตกรรม ผู้ขับเคลื่อนระบบสาธารณสุขด้วยเทคโนโลยีและระบบอัตโนมัติ</p>
            </div>

            {/* English Content */}
            <div className="lg:w-1/2 px-4 mt-8 lg:mt-0">
                <h2 className="text-4xl font-bold">Wirun Wetsiri, B.Pharm, MBA, FCPA</h2>
                <p className="text-xl mt-4">Innovating Healthcare with Technology and Automation</p>
            </div>
        </div>

        <div className="mt-8">
          <a href="#about" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full m-2">เกี่ยวกับผม (About Me)</a>
          <a href="#portfolio" className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full m-2">ผลงาน (Portfolio)</a>
          <a href="#contact" className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-full m-2">ติดต่อ (Contact)</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;