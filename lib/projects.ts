export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
};
export const projects: Project[] = [
  {
    slug: 'portfolio',
    title: 'Portfolio cá nhân',
    description: 'HTML, CSS, JS, React, Next.js',
    tags: ['web'],
  },
  {
    slug: 'pendulum',
    title: 'Con lắc đơn',
    description: 'Mô phỏng con lắc đơn bằng JavaScript',
    tags: ['web', 'physics'],
  },
  {
    slug: 'double-pendulum',
    title: 'Con lắc kép',
    description: 'Mô phỏng con lắc kép bằng JavaScript',
    tags: ['web', 'physics'],
  },
  {
    slug: 'spring-pendulum',
    title: 'Con lắc lò xo',
    description: 'Mô phỏng con lắc lò xo bằng JavaScript',
    tags: ['web', 'physics'],
  }
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}