import Accordion from "@/components/ui/Accordion";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function FaqSection() {
  return (
    <section data-webild-section="faq" id="faq" className="relative w-full py-24 bg-background">
      <div className="w-content-width mx-auto">
        <div className="text-center mb-16">
          <TextAnimation
            text="Sıkça Sorulan Sorular"
            variant="slide-up"
            tag="h2"
            className="text-4xl font-bold text-foreground mb-4"
            gradientText={false}
          />
          <TextAnimation
            text="Gayrimenkul alım, satım ve kiralama süreçleriyle ilgili en çok merak edilen soruların cevapları."
            variant="slide-up"
            tag="p"
            className="text-lg text-accent max-w-2xl mx-auto"
            gradientText={false}
          />
        </div>
        <ScrollReveal variant="slide-up">
          <div className="max-w-3xl mx-auto">
            <Accordion items={[
              {
                title: "Neden NEXTGEN Realty ile çalışmalıyım?",
                content: "Hatay ve Antakya bölgesindeki derin piyasa bilgimiz, güvenilir hizmet anlayışımız ve geniş portföyümüz ile size en uygun gayrimenkul çözümlerini sunuyoruz."
              },
              {
                title: "Ev alım satım sürecinde hangi hizmetleri sunuyorsunuz?",
                content: "Değerleme, pazarlama, tapu işlemleri takibi, kredi danışmanlığı ve hukuki süreçlerde uçtan uca destek sağlıyoruz."
              },
              {
                title: "Gayrimenkulümün değerini nasıl belirliyorsunuz?",
                content: "Bölgesel piyasa analizleri, emsal karşılaştırmaları ve güncel ekonomik verileri göz önünde bulundurarak gayrimenkulünüzün en doğru ve rekabetçi değerini belirliyoruz."
              },
              {
                title: "Kiralama işlemlerinde güvence sağlıyor musunuz?",
                content: "Evet, hem kiracı hem de mülk sahibi haklarını koruyan detaylı sözleşmeler hazırlıyor ve güvenilir profillerle çalışmaya özen gösteriyoruz."
              }
            ]} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}