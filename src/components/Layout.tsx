import FooterSimpleMedia from '@/components/sections/footer/FooterSimpleMedia';
import NavbarFloatingLogo from '@/components/ui/NavbarFloatingLogo';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';

function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const whatsappUrl = "https://wa.me/905323829330";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="relative bg-white text-gray-800 p-4 rounded-2xl shadow-xl border border-gray-100 max-w-[200px]"
          >
            <button 
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={14} />
            </button>
            <p className="text-sm font-medium pr-4">
              Merhaba 👋<br/>
              Size nasıl yardımcı olabiliriz?
            </p>
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b border-r border-gray-100 transform rotate-45"></div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-lg flex items-center justify-center transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <MessageCircle size={32} className={isHovered ? "animate-pulse" : ""} />
      </motion.a>
    </div>
  );
}

export default function Layout() {
  const navItems = [
  {
    "name": "Hakkımızda",    "href": "#about"
  },
  {
    "name": "Hizmetlerimiz",    "href": "#features"
  },
  {
    "name": "Referanslar",    "href": "#testimonials"
  },
  {
    "name": "İletişim",    "href": "#contact"
  }
];

  return (
    <StyleProvider buttonVariant="magnetic" siteBackground="aurora" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFloatingLogo
      logo="NEXTGEN Realty"
      logoImageSrc="https://storage.googleapis.com/webild/users/user_3E2arOFG4Htirl9TNQlD6gQE12O/uploaded-1782907051170-bqe7k763.png"
      ctaButton={{
        text: "İletişime Geç",        href: "#contact"}}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <WhatsAppButton />
      <SectionErrorBoundary name="footer">
        <FooterSimpleMedia
      brand="NEXTGEN Realty"
      columns={[
        {
          title: "Hızlı Erişim",          items: [
            {
              label: "Anasayfa",              href: "/"},
            {
              label: "Hakkımızda",              href: "#about"},
            {
              label: "İletişim",              href: "#contact"},
          ],
        },
        {
          title: "Sosyal Medya",          items: [
            {
              label: "Instagram",              href: "https://www.instagram.com/nextgenrealtytr?igsh=cXMwYzhlbjJwMnBo&utm_source=qr"},
          ],
        },
      ]}
      copyright="© 2024 NEXTGEN Realty. Tüm Hakları Saklıdır."
      imageSrc="https://storage.googleapis.com/webild/users/user_3E2arOFG4Htirl9TNQlD6gQE12O/uploaded-1782907051170-bqe7k763.png?_wi=1"
      links={[
        {
          label: "Gizlilik Politikası",          href: "#"},
        {
          label: "KVKK Aydınlatma Metni",          href: "#"},
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
