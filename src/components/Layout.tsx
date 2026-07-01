import FooterSimpleMedia from '@/components/sections/footer/FooterSimpleMedia';
import NavbarFloatingLogo from '@/components/ui/NavbarFloatingLogo';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Hakkımızda",
    "href": "#about"
  },
  {
    "name": "Hizmetlerimiz",
    "href": "#features"
  },
  {
    "name": "Referanslar",
    "href": "#testimonials"
  },
  {
    "name": "İletişim",
    "href": "#contact"
  },
  {
    "name": "Hero",
    "href": "#hero"
  },
  {
    "name": "Metrics",
    "href": "#metrics"
  },
  {
    "name": "Pricing",
    "href": "#pricing"
  }
];

  return (
    <StyleProvider buttonVariant="magnetic" siteBackground="gridDots" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFloatingLogo
      logo="NEXTGEN Realty"
      logoImageSrc="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
      ctaButton={{
        text: "İletişime Geç",
        href: "#contact",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimpleMedia
      brand="NEXTGEN Realty"
      columns={[
        {
          title: "Hızlı Erişim",
          items: [
            {
              label: "Anasayfa",
              href: "/",
            },
            {
              label: "Hakkımızda",
              href: "#about",
            },
            {
              label: "İletişim",
              href: "#contact",
            },
          ],
        },
        {
          title: "Sosyal Medya",
          items: [
            {
              label: "Instagram",
              href: "https://www.instagram.com/nextgenrealtytr/",
            },
          ],
        },
      ]}
      copyright="© 2024 NEXTGEN Realty. Tüm Hakları Saklıdır."
      imageSrc="https://storage.googleapis.com/webild/default/no-image.jpg?id=wyxzpn&_wi=2"
      links={[
        {
          label: "Gizlilik Politikası",
          href: "#",
        },
        {
          label: "KVKK Aydınlatma Metni",
          href: "#",
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
