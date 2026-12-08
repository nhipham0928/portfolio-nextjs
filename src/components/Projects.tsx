'use client';

import { useState, useMemo } from 'react';
import TagFilter from './TagFilter';

interface Project {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  link: string;
  tags: string[];
}

const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'EEG Deception Detection',
    description:
      'EEG signal processing and machine learning for deception detection.',
    image: '/project1.jpg',
    alt: 'EEG Deception Detection',
    link: 'https://github.com/nhipham0928',
    tags: ['Python', 'EEG', 'Machine Learning'],
  },
  {
    number: '02',
    title: 'Tea Leaf Fortune Card',
    description:
      'A C++ card game with a graphical interface built using SFML.',
    image: '/project2.gif',
    alt: 'Tea Leaf Fortune Card',
    link: 'https://github.com/nhipham0928',
    tags: ['C++', 'SFML', 'OOP'],
  },
  {
    number: '03',
    title: 'Image Processing',
    description:
      'Experiments with image processing, filtering and computer vision techniques.',
    image: '/project3.jpg',
    alt: 'Image Processing',
    link: 'https://github.com/nhipham0928',
    tags: ['Python', 'OpenCV', 'DIP'],
  },
  {
    number: '04',
    title: 'Personal Website',
    description:
      'A personal little corner of the internet for projects, hobbies and random things.',
    image: '/project4.gif',
    alt: 'Personal Website',
    link: 'https://github.com/nhipham0928',
    tags: ['Next.js', 'TypeScript', 'CSS'],
  },
];

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = useMemo<string[]>(() => {
    const tagSet = new Set<string>();
    PROJECTS.forEach((pj) => pj.tags.forEach((tag) => tagSet.add(tag)));
    return Array.from(tagSet);
  }, []);

  const filteredProjects = useMemo<Project[]>(() => {
    const query = searchQuery.trim().toLowerCase();

    return PROJECTS.filter((pj) => {
      const matchesTag = !selectedTag || pj.tags.includes(selectedTag);
      const matchesSearch =
        !query ||
        pj.title.toLowerCase().includes(query) ||
        pj.description.toLowerCase().includes(query) ||
        pj.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesTag && matchesSearch;
    });
  }, [searchQuery, selectedTag]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedTag(null);
  };

  return (
    <section id="projects" className="projects-section">
      <div className="section-heading">
        <h2>Projects</h2>
      </div>

      <TagFilter
        tags={allTags}
        selectedTag={selectedTag}
        onSelectTag={setSelectedTag}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {filteredProjects.length > 0 ? (
        <div className="projects-showcase">
          {filteredProjects.map((pj) => (
            <a
              key={pj.number}
              href={pj.link}
              className="project-card"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="project-image">
                <img
                  src={pj.image}
                  alt={pj.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="project-info">
                <p className="project-number">{pj.number}</p>
                <h3>{pj.title}</h3>
                <p className="project-description">{pj.description}</p>
                <div className="project-tags">
                  {pj.tags.map((tag) => (
                    <span
                      key={tag}
                      className={selectedTag === tag ? 'highlight' : ''}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="projects-empty">
          <p>No projects found matching your filter.</p>
          <button type="button" className="button" onClick={handleReset}>
            Reset filter
          </button>
        </div>
      )}
    </section>
  );
}