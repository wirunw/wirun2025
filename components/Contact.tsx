import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-100 text-gray-800">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-8">
            <h2 className="text-3xl font-bold">มาร่วมกันสร้างสรรค์อนาคตของวงการสาธารณสุข</h2>
            <p className="text-xl mt-2 text-gray-600">Let's Build the Future of Healthcare Together</p>
        </div>
        <p className="max-w-3xl mx-auto mb-8">
            ผมยินดีเสมอที่จะพูดคุยเกี่ยวกับโอกาสในการทำงานร่วมกัน, โครงการวิจัย, การบรรยาย หรือประเด็นอื่นๆ ที่น่าสนใจเกี่ยวกับการผสานเทคโนโลยีและสุขภาพ.
            <br />
            <span className="text-sm text-gray-600">
                I am always open to discussing collaboration opportunities, research projects, speaking engagements, or any interesting ideas at the intersection of technology and health.
            </span>
        </p>
        <div className="space-y-4">
            <p className="text-xl font-semibold"><strong>Email:</strong> wirun.wetsiri@gmail.com</p>
            <p className="text-xl font-semibold"><strong>Tel / Phone:</strong> 081-822-8552 / +6681-822-8552</p>
        </div>
        <div className="mt-8 flex justify-center space-x-6">
            <a href="https://www.linkedin.com/in/wirunw/" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="text-gray-500 hover:text-blue-700">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
            </a>
            <a href="https://www.facebook.com/asryhero/" target="_blank" rel="noopener noreferrer" title="Facebook" className="text-gray-500 hover:text-blue-600">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                </svg>
            </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
