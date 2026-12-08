'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Headphones,
  Palette,
  BookOpen,
  Laugh,
  Music,
  type LucideIcon,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';

type HobbyId = 'music' | 'art' | 'books' | 'meme';

interface HobbyItem {
  id: HobbyId;
  label: string;
  Icon: LucideIcon;
}

const HOBBIES: HobbyItem[] = [
  { id: 'music', label: 'Music', Icon: Headphones },
  { id: 'art', label: 'Art', Icon: Palette },
  { id: 'books', label: 'Books', Icon: BookOpen },
  { id: 'meme', label: 'Meme', Icon: Laugh },
];

export default function About() {
  const { isPlaying, startMusic, stopMusic } = useSite();
  const [activeHobby, setActiveHobby] = useState<HobbyId | null>(null);
  const hobbiesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = hobbiesRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && isPlaying) {
            stopMusic();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isPlaying, stopMusic]);

  const handleSelectHobby = (id: HobbyId) => {
    setActiveHobby(id);
    if (id === 'music') {
      startMusic();
    } else {
      stopMusic();
    }
  };

  const renderHobbyContent = () => {
    switch (activeHobby) {
      case 'music':
        return (
          <div className="music-intro">
            <strong>
              <Music size={17} />
              <span>Favorite Track:</span>
            </strong>
            <p>
              A gentle melody I keep on repeat while coding and running
              experiments. Hope you enjoy it too!
            </p>
          </div>
        );
      case 'art':
        return 'Astronomy-inspired visuals, celestial palettes, and creative web design.';
      case 'books':
        return 'Forensic science, criminal psychology, and books that unravel the hidden mechanics of the human mind.';
      case 'meme':
        return 'A curated collection of chaotic memes to keep the bugs from breaking my spirit.';
      default:
        return 'Pick one :)';
    }
  };

  return (
    <section id="about" className="about">
      <div className="section-heading">
        <h2>About Me</h2>
      </div>

      <div className="about-content">
        <div className="about-gallery">
          <div className="about-photo">
            <img
              src="/about.png"
              alt="Nhi Pham Portrait"
              width={350}
              height={437}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="about-info">
          <div className="about-intro">
            <p className="about-intro-small">a little bit about me</p>
            <h3>Hi, I&apos;m Nhi.</h3>
            <p>
              Physics was never just a major to me—it felt like a quiet destiny.
              There is a subtle poetry in how the universe operates, and I love
              translating that invisible rhythm into lines of code and tangible
              signals.
            </p>
            <p>
              Currently spending my days calibrating systems at Bosch and
              exploring the intersection between physical hardware, algorithms,
              and curiosity.
            </p>
          </div>

          <div className="about-block">
            <h3>Journey</h3>
            <div className="study-item">
              <div>
                <strong>Bosch Global Software Technologies</strong>
                <span>Calibration Engineer Intern</span>
              </div>
              <span className="study-year">Present</span>
            </div>

            <div className="study-item">
              <div>
                <strong>University of Science, VNU-HCM</strong>
                <span>Physics and Computer Science (Senior)</span>
              </div>
              <span className="study-year">2023 — 2027</span>
            </div>

            <div className="study-item">
              <div>
                <strong>Things I&apos;ve been learning</strong>
                <span>Physics · Signal Processing · Machine Learning</span>
              </div>
            </div>
          </div>

          <div className="about-block">
            <h3>Skills</h3>
            <div className="skills-list">
              <div className="skill-group">
                <span className="skill-label">Technical</span>
                <div className="skill-tags">
                  <span>Python</span>
                  <span>C / C++ / C#</span>
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>Matlab</span>
                  <span>TypeScript</span>
                  <span>Next.js</span>
                </div>
              </div>

              <div className="skill-group">
                <span className="skill-label">Languages</span>
                <div className="skill-tags">
                  <span>Vietnamese</span>
                  <span>English</span>
                  <span>Chinese</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-block" ref={hobbiesRef}>
            <h3>Hobbies</h3>
            <div className="hobby-tabs">
              {HOBBIES.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  className={activeHobby === id ? 'active' : ''}
                  onClick={() => handleSelectHobby(id)}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className="hobby-content">{renderHobbyContent()}</div>
          </div>
        </div>
      </div>
    </section>
  );
}