// Every past AMC 10, AMC 12 and AIME, with links to the AoPS Wiki, which hosts
// the official problems (copyright MAA) along with community solutions.
export type Contest = 'AMC 10' | 'AMC 12' | 'AIME';

export interface PastTest {
  id: string;        // e.g. "2024-amc-10a"
  year: number;
  contest: Contest;
  name: string;      // e.g. "2024 AMC 10A"
  wiki: string;      // AoPS page base, e.g. "2024_AMC_10A"
  minutes: number;
  problems: number;
  maxScore: number;
}

export const LATEST_YEAR = 2026;
const WIKI = 'https://artofproblemsolving.com/wiki/index.php/';

export const wikiLinks = (t: PastTest) => ({
  problems: `${WIKI}${t.wiki}_Problems`,
  solutions: `${WIKI}${t.wiki}`,
  answers: `${WIKI}${t.wiki}_Answer_Key`,
});

function amc(year: number, level: 10 | 12): PastTest[] {
  const contest: Contest = level === 10 ? 'AMC 10' : 'AMC 12';
  const make = (label: string, wiki: string): PastTest => ({
    id: `${year}-${wiki.slice(5).toLowerCase().replace(/_/g, '-')}`,
    year, contest, name: `${year} ${label}`, wiki, minutes: 75, problems: 25, maxScore: 150,
  });
  // The AMC 10 and 12 started in 2000 and split into A and B versions in 2002.
  if (year < 2002) return [make(`AMC ${level}`, `${year}_AMC_${level}`)];
  // In 2021 the contest was held twice, in the spring and the fall.
  if (year === 2021) return ['A', 'B'].flatMap((v) => [
    make(`AMC ${level}${v} (Spring)`, `2021_AMC_${level}${v}`),
    make(`AMC ${level}${v} (Fall)`, `2021_Fall_AMC_${level}${v}`),
  ]);
  return ['A', 'B'].map((v) => make(`AMC ${level}${v}`, `${year}_AMC_${level}${v}`));
}

function aime(year: number): PastTest[] {
  const make = (label: string, wiki: string): PastTest => ({
    id: `${year}-${wiki.slice(5).toLowerCase().replace(/_/g, '-')}`,
    year, contest: 'AIME', name: `${year} ${label}`, wiki, minutes: 180, problems: 15, maxScore: 15,
  });
  // The AIME began in 1983 and has had two versions (I and II) since 2000.
  if (year < 2000) return [make('AIME', `${year}_AIME`)];
  return [make('AIME I', `${year}_AIME_I`), make('AIME II', `${year}_AIME_II`)];
}

const years = (from: number) => Array.from({ length: LATEST_YEAR - from + 1 }, (_, i) => LATEST_YEAR - i);

export const pastTests: Record<Contest, PastTest[]> = {
  'AMC 10': years(2000).flatMap((y) => amc(y, 10)),
  'AMC 12': years(2000).flatMap((y) => amc(y, 12)),
  AIME: years(1983).flatMap(aime),
};
