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

const categories = [
  { id: 'satilik-daireler', title: 'Satılık Daireler', data: satilikDaireler },
  { id: 'kiralik-daireler', title: 'Kiralık Daireler', data: kiralikDaireler },
  { id: 'satilik-arsalar', title: 'Satılık Arsalar', data: satilikArsalar },
  { id: 'kiralik-dukkanlar', title: 'Kiralık Dükkanlar', data: kiralikDukkanlar },
];

const CategorySlider = ({ category }: { category: any }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
      
      const itemWidth = scrollWidth / category.data.length;
      const newIndex = Math.round(scrollLeft / itemWidth);
      setActiveIndex(Math.min(newIndex, category.data.length - 1));
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [category.data.length]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-6 relative group">
      <div className="flex items-center justify-between border-b border-foreground/10 pb-4">
        <h3 className="text-2xl font-bold text-foreground">
          {category.title}
        </h3>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className="p-2 rounded-full bg-card border border-foreground/10 text-foreground disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent/10 transition-colors"
            aria-label="Önceki"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className="p-2 rounded-full bg-card border border-foreground/10 text-foreground disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent/10 transition-colors"
            aria-label="Sonraki"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 hide-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}} />
        {category.data.map((item: any) => (
          <div 
            key={item.id} 
            className="snap-start shrink-0 w-[85vw] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
          >
            <div className="card group overflow-hidden flex flex-col h-full">
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageOrVideo 
                  imageSrc={item.imageSrc} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold text-foreground shadow-sm">
                  {item.price}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h4 className="text-xl font-bold text-foreground mb-2 line-clamp-1">{item.title}</h4>
                <p className="text-sm text-accent mb-4 line-clamp-2 flex-grow">{item.description}</p>
                
                <div className="grid grid-cols-2 gap-4 py-4 border-t border-foreground/10 mt-auto">
                  <div className="flex items-center gap-2 text-sm text-accent">
                    <MapPin className="w-4 h-4 text-primary-cta" />
                    <span className="truncate">{item.district}, {item.neighborhood}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-accent">
                    <Maximize className="w-4 h-4 text-primary-cta" />
                    <span>{item.sqm} m²</span>
                  </div>
                  {item.rooms && (
                    <div className="flex items-center gap-2 text-sm text-accent col-span-2">
                      <Home className="w-4 h-4 text-primary-cta" />
                      <span>{item.rooms}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex justify-center gap-2 mt-2">
        {Array.from({ length: category.data.length }).map((_, i) => (
          <div 
            key={i} 
            className={`h-2 rounded-full transition-all duration-300 ${activeIndex === i ? 'bg-primary-cta w-6' : 'bg-foreground/20 w-2'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default function PortfoliosSection() {
  return (
    <section id="portfolios" data-webild-section="portfolios" className="relative w-full py-24 bg-background">
      <div className="w-content-width mx-auto">
        <div className="text-center mb-16">
          <TextAnimation variant="slide-up" tag="h2" gradientText={false} className="text-4xl md:text-5xl font-bold text-foreground mb-6" text="İlan Galerisi" />
          <TextAnimation variant="fade-blur" tag="p" gradientText={false} className="text-lg text-accent max-w-2xl mx-auto" text="Size en uygun gayrimenkulü keşfedin" />
        </div>

        <div className="space-y-24">
          {categories.map((category) => (
            <CategorySlider key={category.id} category={category} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button text="Tüm İlanları Gör" variant="secondary" />
        </div>
      </div>
    </section>
  );
}