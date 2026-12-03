/**
 * [CONFIRM] Unsplash stock placeholders (free license) until the client's own photos arrive.
 * Swap any entry for a file in /public/photos (e.g. "/photos/katia.jpg").
 */
const u = (id: string) => `https://images.unsplash.com/${id}`;

export const IMG = {
  road: u("photo-1506664958676-205b41a88d0d"),
  scenic: u("photo-1761237423404-48dc99d06863"),
  instructor: u("photo-1667020854803-0305af085242"),
  evaluation: u("photo-1630406144797-821be1f35d75"),
  adult: u("photo-1612709060421-596380268eaf"),
  nervous: u("photo-1678899091039-9950e7f248b5"),
  teen: u("photo-1516862523118-a3724eb136d7"),
  inCar: u("photo-1537211790624-e6f568af4b13"),
  highway: u("photo-1773871614094-ddd11df362ed"),
  city: u("photo-1785788684002-f500e756047d"),
  trafficLight: u("photo-1557404763-69708cd8b9ce"),
  keys: u("photo-1761014586544-53fe5e1f1e25"),
  confident: u("photo-1527593167147-e9c94a5883e6"),
  everyday: u("photo-1596649714492-a8f90ecb3776"),
} as const;

export type ImgKey = keyof typeof IMG;

/** Unsplash CDN sizing (used by the Photo component). */
export const imgSrc = (src: string, w: number, h?: number) =>
  src.startsWith("https://images.unsplash.com")
    ? `${src}?w=${w}${h ? `&h=${h}` : ""}&fit=crop&q=75&auto=format`
    : src;
