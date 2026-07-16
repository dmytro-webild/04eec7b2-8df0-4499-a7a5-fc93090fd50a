import React from 'react';
import SectionErrorBoundary from '@/components/ui/SectionErrorBoundary';
import TextAnimation from '@/components/ui/TextAnimation';
import Button from '@/components/ui/Button';
import { MapPin, Phone, MessageCircle, Mail, Clock } from 'lucide-react';

export default function ContactMapSection() {
  return (
    <div id="contact-map" data-webild-section="contact-map" className="py-24 bg-background">
      <SectionErrorBoundary name="contact-map">
        <div className="w-content-width mx-auto flex flex-col gap-12">
          
          {/* Header */}
          <div className="text-center flex flex-col items-center gap-4 max-w-3xl mx-auto">
            <TextAnimation 
              text="Bizi Ziyaret Edin" 
              variant="fade-blur" 
              tag="h2" 
              className="text-4xl md:text-5xl font-bold text-foreground"
              gradientText={false}
            />
            <p className="text-lg text-accent">
              Antakya 75. Yıl Bulvarı'ndaki ofisimizde sizleri ağırlamaktan memnuniyet duyarız. Satılık, kiralık ve yatırım fırsatları hakkında uzman danışmanlarımızdan ücretsiz bilgi alabilirsiniz.
            </p>
          </div>

          {/* Content */}
          <div className="flex flex-col-reverse md:flex-row gap-8 items-stretch">
            
            {/* Map (65%) */}
            <div className="w-full md:w-[65%] min-h-[400px] md:min-h-[600px] rounded-2xl overflow-hidden shadow-lg border border-border/50">
              <iframe 
                src="https://maps.google.com/maps?q=36.2203955,36.1488477&t=&z=17&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '400px' }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="NEXTGEN Realty Konum"
              ></iframe>
            </div>

            {/* Info Card (35%) */}
            <div className="w-full md:w-[35%] bg-white rounded-2xl shadow-xl p-8 flex flex-col justify-between border border-gray-100 relative overflow-hidden">
              {/* Subtle gold accent line at the top */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37]"></div>
              
              <div className="flex flex-col gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <MapPin className="w-7 h-7 text-[#D4AF37]" /> NEXTGEN Realty
                  </h3>
                  <p className="text-gray-600 mt-2 font-medium">Hatay'ın Güvenilir Gayrimenkul Danışmanı</p>
                </div>
                
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-50 p-2 rounded-lg">
                      <MapPin className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm uppercase tracking-wider mb-1">Adres</p>
                      <p className="text-gray-600">75. Yıl Bulvarı, Antakya / Hatay</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-50 p-2 rounded-lg">
                      <Phone className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm uppercase tracking-wider mb-1">Telefon</p>
                      <p className="text-gray-600">0532 382 93 30</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-50 p-2 rounded-lg">
                      <MessageCircle className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm uppercase tracking-wider mb-1">WhatsApp</p>
                      <p className="text-gray-600">0532 382 93 30</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-50 p-2 rounded-lg">
                      <Mail className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm uppercase tracking-wider mb-1">E-posta</p>
                      <p className="text-gray-600">info@nextgenrealty.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-50 p-2 rounded-lg">
                      <Clock className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm uppercase tracking-wider mb-1">Çalışma Saatleri</p>
                      <p className="text-gray-600">Pazartesi - Cumartesi<br/>09:00 - 19:00</p>
                      <p className="text-gray-600 mt-1">Pazar<br/>Randevu ile hizmet</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-8">
                <Button 
                  text="🟢 WhatsApp ile İletişime Geç"
                  onClick={() => window.open("https://wa.me/905323829330", "_blank")}
                  className="w-full text-white border-none py-3 text-base shadow-md hover:shadow-lg transition-all flex justify-center"
                  style={{ background: '#25D366' }}
                />
                <Button 
                  text="🔵 Yol Tarifi Al"
                  onClick={() => window.open("https://www.google.com/maps/place/NEXTGEN+EMLAK/@36.2199996,36.148773,19z/data=!4m6!3m5!1s0x1525c3005e74f3a1:0x4f1ce223baa2aa91!8m2!3d36.2203955!4d36.1488477!16s%2Fg%2F11nqxz0zp5?entry=ttu&g_ep=EgoyMDI2MDcxMy4wIKXMDSoASAFQAw%3D%3D", "_blank")}
                  className="w-full text-white border-none py-3 text-base shadow-md hover:shadow-lg transition-all flex justify-center"
                  style={{ background: '#4285F4' }}
                />
              </div>
            </div>

          </div>
        </div>
      </SectionErrorBoundary>
    </div>
  );
}