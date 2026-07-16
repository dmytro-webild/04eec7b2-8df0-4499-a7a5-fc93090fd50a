import { useState, useEffect, useRef } from 'react';
import { MapPin, Maximize, Home, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import ImageOrVideo from '@/components/ui/ImageOrVideo';
import TextAnimation from '@/components/ui/TextAnimation';

const generateData = (count: number, template: any) => {
  return Array.from({ length: count }).map((_, i) => ({
    ...template,
    id: `${template.idPrefix}-${i + 1}`,
    title: `${template.title} ${i + 1}`,
  }));
};

const satilikDaireler = [
  {
    id: 'sd-1',
    imageSrc: 'http://img.b2bpic.net/free-photo/business-woman-with-laptop-looking-away_23-2148317298.jpg',
    title: 'Lüks 3+1 Daire',
    district: 'Antakya',
    neighborhood: 'Odabaşı',
    sqm: '145',
    rooms: '3+1',
    price: '3.250.000 ₺',
    description: 'Site içerisinde, havuzlu ve güvenlikli lüks daire. Modern mimari ve geniş kullanım alanı.'
  },
  {
    id: 'sd-2',
    imageSrc: 'http://img.b2bpic.net/free-photo/close-up-elegant-entrepreneur-with-big-smile_1098-3507.jpg',
    title: 'Merkezi Konumda 2+1',
    district: 'Defne',
    neighborhood: 'Sümerler',
    sqm: '110',
    rooms: '2+1',
    price: '2.100.000 ₺',
    description: 'Ulaşıma yakın, masrafsız, hemen taşınmaya hazır ara kat daire.'
  },
  ...generateData(2, {
    idPrefix: 'sd-gen',
    imageSrc: 'http://img.b2bpic.net/free-photo/middle-aged-businesswoman-smiling_1262-21181.jpg',
    title: 'Yatırımlık Daire',
    district: 'Antakya',
    neighborhood: 'Saraykent',
    sqm: '120',
    rooms: '3+1',
    price: '2.800.000 ₺',
    description: 'Yüksek kira getirili, yeni binada fırsat daire.'
  })
];

const kiralikDaireler = [
  {
    id: 'kd-1',
    imageSrc: 'http://img.b2bpic.net/free-photo/businesswoman-leader-modern-office-with-businesspeople-workin_1139-956.jpg',
    title: 'Eşyalı 1+1 Stüdyo',
    district: 'Antakya',
    neighborhood: 'Ürgenpaşa',
    sqm: '65',
    rooms: '1+1',
    price: '12.000 ₺ / Ay',
    description: 'Üniversiteye yakın, full eşyalı, masrafsız kiralık daire.'
  },
  ...generateData(5, {
    idPrefix: 'kd-gen',
    imageSrc: 'http://img.b2bpic.net/free-photo/cheerful-handsome-businessman_1262-21003.jpg',
    title: 'Geniş Aile Tipi Daire',
    district: 'Defne',
    neighborhood: 'Harbiye',
    sqm: '160',
    rooms: '4+1',
    price: '18.000 ₺ / Ay',
    description: 'Geniş balkonlu, doğa manzaralı, ferah kiralık daire.'
  })
];

const satilikArsalar = [
  {
    id: 'sa-1',
    imageSrc: 'http://img.b2bpic.net/free-photo/business-man-cheerful-walking-concept_53876-42819.jpg',
    title: 'İmara Açık Arsa',
    district: 'Antakya',
    neighborhood: 'Gülderen',
    sqm: '500',
    price: '1.500.000 ₺',
    description: 'Yola cepheli, altyapı sorunu olmayan yatırımlık arsa.'
  },
  ...generateData(3, {
    idPrefix: 'sa-gen',
    imageSrc: 'http://img.b2bpic.net/free-photo/portrait-happy-showroom-agent-shaking-hands-with-clients-after-closing-deal_482257-124430.jpg',
    title: 'Ticari İmarlı Arsa',
    district: 'Defne',
    neighborhood: 'Çekmece',
    sqm: '1000',
    price: '4.200.000 ₺',
    description: 'Ana yola yakın, ticari proje geliştirmeye uygun fırsat arsa.'
  })
];

const kiralikDukkanlar = [
  {
    id: 'kdk-1',
    imageSrc: 'http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg',
    title: 'Ana Cadde Üzeri Dükkan',
    district: 'Antakya',
    neighborhood: 'Atatürk Caddesi',
    sqm: '120',
    price: '35.000 ₺ / Ay',
    description: 'Yaya trafiğinin yoğun olduğu bölgede, geniş vitrinli kiralık dükkan.'
  },
  ...generateData(3, {
    idPrefix: 'kdk-gen',
    imageSrc: 'http://img.b2bpic.net/free-photo/businessman-with-tablet_1098-135.jpg',
    title: 'Köşe Başı Mağaza',
    district: 'Antakya',
    neighborhood: 'Köprübaşı',
    sqm: '85',
    price: '25.000 ₺ / Ay',
    description: 'Tabela değeri yüksek, masrafsız, hemen kullanıma hazır dükkan.'
  })
];

function PortfolioCard({ item }: { item: any }) {
  return (
    <div className="card group flex flex-col overflow-hidden rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <ImageOrVideo imageSrc={item.imageSrc} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute top-4 right-4 rounded-full bg-background/90 px-3 py-1 text-sm font-semibold text-foreground backdrop-blur-sm shadow-sm">
          {item.price}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h4 className="mb-2 text-xl font-bold text-foreground">{item.title}</h4>
        <p className="mb-4 text-sm text-accent line-clamp-2">{item.description}</p>
        
        <div className="mb-6 mt-auto grid grid-cols-2 gap-y-3 text-sm text-foreground/80">
          <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary-cta" /> <span className="truncate">{item.district}, {item.neighborhood}</span></div>
          <div className="flex items-center gap-2"><Maximize className="h-4 w-4 text-primary-cta" /> <span>{item.sqm} m²</span></div>
          {item.rooms && <div className="flex items-center gap-2"><Home className="h-4 w-4 text-primary-cta" /> <span>{item.rooms}</span></div>}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row mt-auto pt-4 border-t border-foreground/10">
          <Button text="Detayları İncele" variant="secondary" className="flex-1 justify-center text-xs py-2" />
          <Button text="WhatsApp ile Bilgi Al" variant="primary" className="flex-1 justify-center text-xs py-2" onClick={() => window.open(`https://wa.me/905323829330?text=Merhaba, ${item.title} ilanı hakkında bilgi almak istiyorum.`, '_blank')} />
        </div>
      </div>
    </div>
  );
}

function CategoryBlock({ title, items }: { title: string, items: any[] }) {
  return (
    <div>
      <h3 className="mb-8 text-2xl font-bold text-foreground border-b border-foreground/10 pb-4">{title}</h3>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <PortfolioCard key={idx} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function PortfoliosSection() {
  return (
    <section id="portfolios" data-webild-section="portfolios" className="relative w-full py-24 bg-background">
      <div className="w-content-width mx-auto">
        <div className="mb-16 text-center">
          <TextAnimation text="Portföylerimiz" variant="slide-up" tag="h2" className="text-4xl font-bold text-foreground md:text-5xl" gradientText={false} />
          <p className="mt-4 text-lg text-accent">Size en uygun gayrimenkulü keşfedin</p>
        </div>

        <div className="flex flex-col gap-24">
           <CategoryBlock title="Satılık Daireler" items={satilikDaireler.slice(0, 4)} />
           <CategoryBlock title="Kiralık Daireler" items={kiralikDaireler.slice(0, 6)} />
           <CategoryBlock title="Satılık Arsalar" items={satilikArsalar.slice(0, 4)} />
           <CategoryBlock title="Kiralık Dükkanlar" items={kiralikDukkanlar.slice(0, 4)} />
        </div>
      </div>
    </section>
  );
}