import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface Slide {
  src: string;
  alt: string;
  priority?: boolean;
}

const slides: Slide[] = [
  { src: '/home1.webp', alt: 'Nhi Slide 1', priority: true },
  { src: '/home2.webp', alt: 'Nhi Slide 2' },
  { src: '/home3.webp', alt: 'Nhi Slide 3' },
  { src: '/home4.webp', alt: 'Nhi Slide 4' },
  { src: '/home1.webp', alt: 'Nhi Slide 1' },
  { src: '/home2.webp', alt: 'Nhi Slide 2' },
  { src: '/home3.webp', alt: 'Nhi Slide 3' },
  { src: '/home4.webp', alt: 'Nhi Slide 4' },
];

export default function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <h1>just nhi’s space.</h1>
        <p className="home-description">
          Destined with Physics, crafting logic through code, and fine-tuning
          signals at Bosch. Welcome to my little corner.
        </p>
        <Link href="/about" className="button">
          <span>explore</span>
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="home-image">
        <div className="home-slider">
          <div className="home-track">
            {slides.map((slide, idx) => (
              <div className="home-slide" key={idx}>
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={360}
                  height={450}
                  fetchPriority={slide.priority ? 'high' : undefined}
                  loading={slide.priority ? undefined : 'lazy'}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}