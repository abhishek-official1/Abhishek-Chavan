export type Note = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  published: boolean;
};

export const notes: readonly Note[] = [
  {
    slug: "first-research-note",
    title: "A future research note",
    date: "2026-09-23",
    excerpt: "A private draft reserved for the first public research note.",
    published: false,
  },
];
