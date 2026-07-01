import AboutText from '@/components/sections/about/AboutText';
import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesComparison from '@/components/sections/features/FeaturesComparison';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricsMediaCards from '@/components/sections/metrics/MetricsMediaCards';
import PricingSplitCards from '@/components/sections/pricing/PricingSplitCards';
import TeamListCards from '@/components/sections/team/TeamListCards';
import TestimonialMarqueeCards from '@/components/sections/testimonial/TestimonialMarqueeCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplit
      tag="Hatay'ın Güvenilir Emlak Partneri"
      title="Hatay'ın Güvenilir Gayrimenkul Danışmanı"
      description="Antakya ve Defne başta olmak üzere Hatay genelinde satılık ve kiralık daire, iş yeri ve arsa çözümleri sunuyoruz. Güçlü portföyümüzle hayalinizdeki gayrimenkule güvenle ulaşın."
      primaryButton={{
        text: "Portföyü İncele",
        href: "#features",
      }}
      secondaryButton={{
        text: "Bize Ulaşın",
        href: "#contact",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/real-estate-office-scene_23-2147653306.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutText
      title="NEXTGEN Realty Hakkında"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsMediaCards
      tag="Başarılarımız"
      title="Sektördeki Gücümüz"
      description="Hatay gayrimenkul piyasasında deneyim ve güven."
      metrics={[
        {
          value: "4+",
          title: "Yıllık Deneyim",
          description: "Sektörde uzmanlaşmış bilgi birikimi.",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-beautiful-middle-aged-gray-haired-female-architect-wearing-eyeglasses-smiling-gesturing-while-sitting-front-computer-feeling-happy-as-she-finished-working-big-project_344912-1638.jpg",
        },
        {
          value: "500+",
          title: "Başarılı İşlem",
          description: "Memnuniyet odaklı danışmanlık süreci.",
          imageSrc: "http://img.b2bpic.net/free-photo/real-estate-agents-business-meeting_23-2147650184.jpg",
        },
        {
          value: "98%",
          title: "Müşteri Memnuniyeti",
          description: "Güveniniz bizim en büyük ödülümüz.",
          imageSrc: "http://img.b2bpic.net/free-photo/arab-business-worker-chatting-with-coworker-using-smartphone_482257-78117.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesComparison
      tag="Neden Biz?"
      title="Avantajlarınız"
      description="Profesyonel hizmet ve özel çözümler."
      negativeItems={[
        "Sıradan emlak ilanları",
        "Yavaş geri dönüşler",
        "Güvensiz süreçler",
      ]}
      positiveItems={[
        "Antakya ve Defne uzmanlığı",
        "Güvenilir kiracı seçimi",
        "DASK Hediye Kampanyası",
        "İşlek cadde dükkânları",
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingSplitCards
      tag="Kampanyamız"
      title="Evini Kirala, DASK Hediyeni Al"
      description="Evini bizim aracılığımızla kiraya veren müşterilerimize özel."
      plans={[
        {
          tag: "Popüler",
          price: "Hediye",
          period: "Kampanya",
          description: "Güvenilir kiracı seçimi ve sigorta desteği.",
          primaryButton: {
            text: "Hemen Başvur",
            href: "#contact",
          },
          featuresTitle: "Neler Dahil?",
          features: [
            "Profesyonel danışmanlık",
            "Kiracı doğrulama",
            "DASK Sigortası Hediye",
            "Sözleşme yönetimi",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="team" data-section="team">
    <SectionErrorBoundary name="team">
          <TeamListCards
      tag="Ekibimiz"
      title="Uzman Danışman Kadrosu"
      groups={[
        {
          title: "Yönetim ve Danışmanlık",
          members: [
            {
              name: "NEXTGEN Realty",
              role: "Gayrimenkul Ekibi",
              detail: "Hatay genelinde profesyonel çözüm ortağınız.",
              imageSrc: "http://img.b2bpic.net/free-photo/pretty-excited-girl-cozy-sweater-joyfully-showing-thumb-up-gesture-blue-background_574295-3850.jpg",
            },
          ],
          imageSrc: "https://storage.googleapis.com/webild/default/no-image.jpg?id=wyxzpn&_wi=1",
          imageAlt: "happy client portrait young man",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeCards
      tag="Referanslarımız"
      title="Müşterilerimiz Ne Diyor?"
      testimonials={[
        {
          name: "Ahmet K.",
          role: "Ev Sahibi",
          quote: "Yeni evimizi çok kısa sürede bulduk. Sürecin başından sonuna kadar bizimle ilgilendiler.",
          imageSrc: "http://img.b2bpic.net/free-photo/receiving-keys-happy-couple-together-their-new-house-conception-moving_146671-16174.jpg",
        },
        {
          name: "Elif T.",
          role: "Dükkân Sahibi",
          quote: "Dükkân kiralama sürecimiz beklediğimizden çok daha hızlı tamamlandı. Bölgeye gerçekten hâkimler.",
          imageSrc: "http://img.b2bpic.net/free-photo/multiracial-family-getting-home-consultation-choosig-colors-floor_1157-47964.jpg",
        },
        {
          name: "Mehmet A.",
          role: "Yatırımcı",
          quote: "Evim için güvenilir kiracı bulmaları en büyük avantaj oldu. DASK hediyesi de güzel bir jestti.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-businesswoman-her-coworkers-clapping-hands-meeting-office_637285-207.jpg",
        },
        {
          name: "Seda Y.",
          role: "Yatırımcı",
          quote: "Antakya'da yatırım yapmak isteyen herkese tavsiye ederim. Portföyleri oldukça geniş.",
          imageSrc: "http://img.b2bpic.net/free-photo/blond-businessman-happy-expression_1194-3864.jpg",
        },
        {
          name: "Murat D.",
          role: "Alıcı",
          quote: "İlk kez ev satın aldığımız için çok soru sorduk ama her aşamada sabırla yardımcı oldular.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-handsome-man-looking-camera_23-2147891187.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="İletişim"
      text="Antakya 75. Yıl Bulvarı'ndaki ofisimizden Hatay'ın her yerine hizmet veriyoruz. Bizimle iletişime geçin."
      primaryButton={{
        text: "WhatsApp'tan Yaz",
        href: "https://wa.me/905xxxxxxxxx",
      }}
      secondaryButton={{
        text: "Instagram'a Git",
        href: "https://www.instagram.com/nextgenrealtytr/",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
