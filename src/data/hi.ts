// Content for rrreksa.com/hi, the personal page. Images live in public/hi.

export const hi = {
  intro: "hi!",
  location: "south jakarta",
  links: [
    { label: "instagram", href: "https://www.instagram.com/reksafarrel/" },
    { label: "spotify", href: "https://open.spotify.com/user/21ts4zqdje7ca36nmbq6377fy" },
    { label: "linkedin", href: "https://www.linkedin.com/in/farrel-reksa/" },
    { label: "github", href: "https://github.com/farrelrp" },
    { label: "email", href: "mailto:farrelreksa@gmail.com" },
  ],
};

/** One thing I'm pushing on people right now. Can be anything: a song, a show, a place. */
export const recommend = {
  kind: "song",
  title: "slow line",
  by: "tricot",
  from: "爆裂トリコさん",
  cover: "/hi/slow-line.jpg",
  href: "https://open.spotify.com/track/4qJ2SyzlOi0ArAryviBtIv",
  cta: "listen on spotify",
};

export type Shelf = {
  title: string;
  by: string;
  cover: string;
  href?: string;
};

export const albums: Shelf[] = [
  { title: "In Rainbows", by: "Radiohead", cover: "/hi/in-rainbows.jpg" },
  { title: "Grace", by: "Jeff Buckley", cover: "/hi/grace.jpg" },
  { title: "Blonde", by: "Frank Ocean", cover: "/hi/blond.jpg" },
  { title: "SMILE! :D", by: "Porter Robinson", cover: "/hi/smile.jpg" },
  { title: "eureka", by: "Kinoko Teikoku", cover: "/hi/eureka.jpg" },
  { title: "IGOR", by: "Tyler, The Creator", cover: "/hi/igor.jpg" },
  { title: "Vessel", by: "Twenty One Pilots", cover: "/hi/vessel.jpg" },
  { title: "Remains", by: "東京酒吐座 (Tokyo Shoegazer)", cover: "/hi/remains.jpg" },
  { title: "The New Abnormal", by: "The Strokes", cover: "/hi/the-new-abnormal.jpg" },
];

export const manga: Shelf[] = [
  { title: "Oyasumi Punpun", by: "Inio Asano", cover: "/hi/punpun.jpg", href: "https://anilist.co/manga/34632" },
  { title: "The Climber", by: "Shinichi Sakamoto", cover: "/hi/the-climber.jpg", href: "https://anilist.co/manga/37375" },
  { title: "Goodbye, Eri", by: "Tatsuki Fujimoto", cover: "/hi/goodbye-eri.jpg", href: "https://anilist.co/manga/146983" },
  { title: "Blood on the Tracks", by: "Shuzo Oshimi", cover: "/hi/blood-on-the-tracks.jpg", href: "https://anilist.co/manga/98397" },
  { title: "Welcome Back, Alice", by: "Shuzo Oshimi", cover: "/hi/welcome-back-alice.jpg", href: "https://anilist.co/manga/116534" },
  { title: "Yotsuba to!", by: "Kiyohiko Azuma", cover: "/hi/yotsuba-to.jpg", href: "https://anilist.co/manga/30104" },
  { title: "Ikoku Nikki", by: "Tomoko Yamashita", cover: "/hi/ikoku-nikki.jpg", href: "https://anilist.co/manga/106331" },
  { title: "We Shall Now Begin Ethics", by: "Shiori Amase", cover: "/hi/we-shall-now-begin-ethics.jpg", href: "https://anilist.co/manga/104780" },
];
