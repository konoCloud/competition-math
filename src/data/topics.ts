export interface Topic {
  slug: string;
  name: string;
  blurb: string;
  ready: boolean;
}

export const topics: Topic[] = [
  {
    slug: 'counting-probability',
    name: 'Counting & Probability',
    blurb: 'Casework, complementary counting, stars and bars, bijections, expected value and recursion.',
    ready: true,
  },
  {
    slug: 'algebra',
    name: 'Algebra',
    blurb: 'Polynomials, Vieta, inequalities, functional equations, sequences and series.',
    ready: false,
  },
  {
    slug: 'number-theory',
    name: 'Number Theory',
    blurb: 'Divisibility, modular arithmetic, primes, Diophantine equations and bases.',
    ready: false,
  },
  {
    slug: 'geometry',
    name: 'Geometry',
    blurb: 'Similar triangles, circles, power of a point, coordinates, trigonometry and 3D.',
    ready: false,
  },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
