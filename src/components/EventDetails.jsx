import { motion } from 'framer-motion';
import bgImage from '../assets/bg image for wedding reception.webp';

function InfoCard({ icon, title, topText, mainText, bottomText, className }) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(128,0,32,0.13)' }}
      transition={{ type: 'spring', stiffness: 250 }}
      className={`rounded-[24px] p-8 text-center bg-white flex flex-col items-center justify-center ${className || 'flex-1'}`}
      style={{
        boxShadow: '0 10px 40px rgba(0,0,0,0.06)',
      }}
    >
      <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-full border border-[#800020]/20" style={{ color: '#800020' }}>
        {icon}
      </div>
      <h4
        className="text-[13px] uppercase tracking-[0.25em] mb-4 text-[#800020] font-medium"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        {title}
      </h4>
      {topText && (
        <p className="text-[15px] mb-1.5 text-gray-500" style={{ fontFamily: 'Lora, serif' }}>
          {topText}
        </p>
      )}
      {mainText && (
        <p className="text-[22px] font-medium" style={{ fontFamily: '"Playfair Display", serif', color: '#800020' }}>
          {mainText}
        </p>
      )}
      {bottomText && (
        <p className="text-[14px] mt-2 text-gray-500" style={{ fontFamily: 'Lora, serif' }}>
          {bottomText}
        </p>
      )}
    </motion.div>
  );
}

export default function EventDetails() {
  return (
    <section 
      className="py-20 px-4 relative bg-top bg-no-repeat bg-cover"
      style={{ backgroundImage: `url("${bgImage}")` }}
    >
      <div className="absolute inset-0 bg-[#fffcf8]/40"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.h2
          className="text-5xl md:text-7xl text-center mb-16"
          style={{ fontFamily: '"Great Vibes", cursive', color: '#800020' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Wedding Details
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-8 justify-center mb-8 max-w-4xl mx-auto">
          <InfoCard
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            }
            title="RECEPTION"
            topText="Saturday"
            mainText="12th Sept 2026"
            bottomText="6:30 PM – 9:00 PM"
          />
          <InfoCard
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            }
            title="WEDDING"
            topText="Sunday"
            mainText="13th Sept 2026"
            bottomText="7:35 AM – 8:35 AM"
          />
        </div>

        <div className="flex justify-center mb-16 max-w-4xl mx-auto">
          <InfoCard
            className="w-full"
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            }
            title="VENUE"
            mainText="Kongu Mahal"
            bottomText="Trichy Road, Sulur, Coimbatore."
          />
        </div>

        {/* Google Maps Embed */}
        <motion.div
          className="max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-xl mb-10"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.1496565164493!2d77.13625797513106!3d11.027396254514178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba855ae73fbd2d7%3A0xb21d1e95f8bed104!2sKongu%20Mahal!5e0!3m2!1sen!2sin!4v1787909205275!5m2!1sen!2sin" 
            width="100%" 
            height="380" 
            style={{ border: 0, display: 'block' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="strict-origin-when-cross-origin"
          ></iframe>
        </motion.div>

        <motion.div 
          className="flex justify-center pb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Kongu+Mahal,+Sulur"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-[#6b4c1a] font-bold tracking-[0.1em] text-sm shadow-md hover:shadow-lg transition-all"
            style={{
              background: 'linear-gradient(135deg, #eaddaa, #d4af37, #eaddaa)',
              boxShadow: '0 8px 20px rgba(212,175,55,0.3)',
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            GET DIRECTIONS
          </a>
        </motion.div>
      </div>
    </section>
  );
}
