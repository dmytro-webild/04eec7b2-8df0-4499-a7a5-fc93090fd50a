import Accordion from "@/components/ui/Accordion";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function FaqSection() {
  return (
    <section data-webild-section="faq" id="faq" className="relative w-full py-24 bg-[#0a0a0a]">
      <div className="w-content-width mx-auto">
        <div className="text-center mb-16">
          <TextAnimation
            text="Sıkça Sorulan Sorular"
            variant="slide-up"
            tag="h2"
            className="text-4xl md:text-5xl font-bold text-[#D4AF37] mb-6"
            gradientText={false}
          />
          <TextAnimation
            text="Gayrimenkul alım, satım ve kiralama süreçleriyle ilgili en çok merak edilen soruların cevaplarını burada bulabilirsiniz. Farklı bir sorunuz varsa bizimle dilediğiniz zaman iletişime geçebilirsiniz."
            variant="slide-up"
            tag="p"
            className="text-lg text-white/80 max-w-3xl mx-auto"
            gradientText={false}
          />
        </div>
        <ScrollReveal variant="slide-up">
          <div className="max-w-3xl mx-auto text-white [&_.text-foreground]:!text-white [&_.text-accent]:!text-white/80 [&_button]:!text-white hover:[&_button]:!text-[#D4AF37] [&_svg]:!text-[#D4AF37] [&_.border-border]:!border-[#D4AF37]/30">
            <Accordion items={[
              {
                title: "Komisyon oranınız nedir?",
                content: "Komisyon oranlarımız, hizmet verilen işlemin türüne ve yürürlükteki yasal mevzuata göre belirlenmektedir. Satış ve kiralama işlemlerinde tüm ücretlendirmeler şeffaf bir şekilde önceden paylaşılır ve herhangi bir sürpriz maliyetle karşılaşmazsınız."
              },
              {
                title: "Evimi ne kadar sürede kiralayabilirsiniz?",
                content: "Bu süre; gayrimenkulün konumu, fiyatı, özellikleri ve piyasa koşullarına göre değişiklik gösterir. Doğru fiyatlandırılan ve talep gören portföylerimizde kiralama süreci çoğu zaman kısa sürede tamamlanmaktadır. Amacımız yalnızca hızlı kiralama değil, aynı zamanda güvenilir kiracı bulmaktır."
              },
              {
                title: "Satılık evimin değerini nasıl belirliyorsunuz?",
                content: "Gayrimenkulünüzün değerini belirlerken bulunduğu bölge, metrekare, bina yaşı, ulaşım olanakları, emsal satışlar ve güncel piyasa verileri detaylı olarak analiz edilir. Böylece hem alıcı hem de satıcı için gerçekçi ve rekabetçi bir fiyat belirlenir."
              },
              {
                title: "DASK yaptırmak zorunlu mudur?",
                content: "Evet. DASK (Zorunlu Deprem Sigortası), Türkiye'de konutlar için yasal olarak zorunludur. NEXTGEN EMLAK olarak, kampanyamız kapsamında evini bizim aracılığımızla kiraya veren müşterilerimize DASK sigortasını hediye ediyoruz."
              },
              {
                title: "Tapu masraflarını kim öder?",
                content: "Tapu harcı ve diğer resmi masraflar yürürlükteki mevzuata göre alıcı ve satıcı arasında paylaşılır. Tarafların karşılıklı anlaşmasına göre farklı bir uygulama da yapılabilir. Sürecin her aşamasında gerekli bilgilendirmeyi yapıyoruz."
              },
              {
                title: "Kiracı doğrulama süreciniz nasıl işliyor?",
                content: "Aday kiracılar; gelir durumu, çalışma bilgileri, referansları ve güvenilirlik kriterleri doğrultusunda değerlendirilir. Amacımız, mülk sahiplerini uzun vadede güvenilir kiracılarla buluşturarak olası riskleri en aza indirmektir."
              },
              {
                title: "Arsa yatırımı için danışmanlık veriyor musunuz?",
                content: "Evet. Antakya, Defne ve Hatay genelinde yatırım potansiyeli yüksek arsa seçenekleri sunuyoruz. Bölgesel gelişim planları ve yatırım fırsatlarını değerlendirerek bütçenize uygun alternatifler konusunda profesyonel danışmanlık sağlıyoruz."
              },
              {
                title: "Ticari gayrimenkul hizmetiniz var mı?",
                content: "Evet. İş yeri, dükkân, ofis ve ticari arsa alım, satım ve kiralama işlemlerinde danışmanlık hizmeti sunuyoruz. Özellikle işlek caddelerde yer alan ticari gayrimenkuller konusunda güçlü bir portföye sahibiz."
              },
              {
                title: "Sadece Antakya ve Defne'de mi hizmet veriyorsunuz?",
                content: "Uzmanlık bölgemiz Antakya ve Defne olmakla birlikte, ihtiyaç doğrultusunda Hatay'ın diğer ilçelerinde de gayrimenkul danışmanlığı hizmeti vermekteyiz."
              },
              {
                title: "Randevu almak ücretli mi?",
                content: "Hayır. Ön görüşme ve danışmanlık randevularımız tamamen ücretsizdir. İster ofisimizde ister telefon ya da WhatsApp üzerinden bizimle iletişime geçebilir, gayrimenkulünüz hakkında uzman ekibimizden destek alabilirsiniz."
              }
            ]} />
          </div>
        </ScrollReveal>

        <ScrollReveal variant="slide-up" delay={0.2}>
          <div className="mt-24 max-w-4xl mx-auto text-center bg-[#111111] border border-[#D4AF37]/30 rounded-2xl p-8 md:p-12 shadow-[0_0_30px_rgba(212,175,55,0.05)]">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Sorunuzun cevabını bulamadınız mı?
            </h3>
            <p className="text-white/70 mb-8 text-lg max-w-2xl mx-auto">
              Uzman danışmanlarımız size memnuniyetle yardımcı olacaktır. Telefon, WhatsApp veya ofisimizi ziyaret ederek bize kolayca ulaşabilirsiniz.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="https://wa.me/905323829330" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <span className="text-xl">🟢</span> WhatsApp'tan Yaz
              </a>
              <a 
                href="tel:+905323829330" 
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-[#D4AF37] hover:bg-[#b5952f] text-black rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <span className="text-xl">📞</span> Hemen Ara
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}