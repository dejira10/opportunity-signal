/**
 * Every picture on the site. All of them are the business's own, from
 * aaavinyl.net (the manufacturers' stock photos on that site are left out).
 * Hosted with the site, uploaded with `heysegment sites images upload`.
 */
export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Their white logo, with the red glow behind it taken off, for the maroon header and the dark footer. */
export const logo: Photo = { src: "https://assets.heysegment.com/site-assets/F267W51353FF.webp", alt: "AAA Vinyl Siding and Window Co. logo", width: 494, height: 210 };

export const iconUrl = "https://assets.heysegment.com/site-assets/2GCN9VFV3EHC.png";

export const photos = {
  /** hero-tan-siding-home */
  hero: { src: "https://assets.heysegment.com/site-assets/WKB0GKMPBXAW.webp", alt: "A one story home with new tan vinyl siding, white windows and black shutters", width: 1920, height: 1102 },
  /** feature-truck-and-ladders */
  feature: { src: "https://assets.heysegment.com/site-assets/B9HTBGJQ7QSP.webp", alt: "The AAA work truck and three ladders at a two story brick home during a window job", width: 1600, height: 1333 },
  /** painted-brick-ranch-white-windows */
  closing: { src: "https://assets.heysegment.com/site-assets/7CAQG739B5J4.webp", alt: "A painted brick ranch home with white windows and black shutters behind a green lawn", width: 1920, height: 998 },
  /** brick-home-arched-windows */
  neighborhood: { src: "https://assets.heysegment.com/site-assets/PJPYH0V4HCVT.webp", alt: "A large brick home with arched white windows and brick front steps", width: 1600, height: 927 },
  /** installer-on-ladder */
  welcomeTall: { src: "https://assets.heysegment.com/site-assets/MJ57189S9B8W.webp", alt: "An installer on a ladder fitting an arched upstairs window in a brick home", width: 622, height: 829 },
  /** aaa-sign-brick-home */
  welcomeSmall: { src: "https://assets.heysegment.com/site-assets/DMJBEXJSSRA4.webp", alt: "A brick home with new white windows and an AAA Vinyl Siding and Windows yard sign", width: 640, height: 640 },
  /** sage-siding-home */
  siding: { src: "https://assets.heysegment.com/site-assets/B45HG9BB5RVK.webp", alt: "A two story home in sage green siding with white trim and a red front door", width: 1000, height: 556 },
  /** white-double-window */
  windows: { src: "https://assets.heysegment.com/site-assets/M2ACQZT3HVZS.webp", alt: "Two new white vinyl windows side by side in a brick wall", width: 1000, height: 1333 },
  /** black-front-door */
  doors: { src: "https://assets.heysegment.com/site-assets/VQ2BK4EY3C0Z.webp", alt: "A black front door at the top of painted steps on a brick ranch home", width: 800, height: 800 },
  /** white-gable-trim */
  trim: { src: "https://assets.heysegment.com/site-assets/M5ARBQM7ZSDE.webp", alt: "White trim along the roofline of a two story brick home", width: 640, height: 808 },
  /** crew-setting-window */
  reasonCrew: { src: "https://assets.heysegment.com/site-assets/YE9B39D10TZM.webp", alt: "Three AAA installers setting a new white window in a wall with white siding", width: 768, height: 960 },
  /** aaa-yard-sign-wave */
  reasonOwners: { src: "https://assets.heysegment.com/site-assets/48CPB0WFPY11.webp", alt: "A man waving behind an AAA yard sign in front of a brick home", width: 800, height: 1000 },
  /** white-siding-black-shutters */
  reasonProducts: { src: "https://assets.heysegment.com/site-assets/7CNC66FQHADG.webp", alt: "White siding with two new windows and black board shutters", width: 720, height: 900 },
  /** installer-beside-window */
  trust: { src: "https://assets.heysegment.com/site-assets/683WZK0HNACM.webp", alt: "A smiling AAA installer in a tool belt beside a newly set window", width: 720, height: 1168 },
};

/** The "Our work" photos, with the caption under each. */
export const gallery: Array<{ photo: Photo; caption: string }> = [
  { photo: { src: "https://assets.heysegment.com/site-assets/0BEGFZWV11TD.webp", alt: "An old window with peeling paint next to the new white window that replaced it", width: 960, height: 416 }, caption: "Before on the left, after on the right" },
  { photo: { src: "https://assets.heysegment.com/site-assets/NDTXMFFQ0NR9.webp", alt: "Ladders against a brick and tan siding home during a job", width: 800, height: 597 }, caption: "Ladders up on a siding and window job" },
  { photo: { src: "https://assets.heysegment.com/site-assets/WKB0GKMPBXAW.webp", alt: "A one story home with new tan vinyl siding, white windows and black shutters", width: 1920, height: 1102 }, caption: "Tan siding with a white porch and trim" },
  { photo: { src: "https://assets.heysegment.com/site-assets/SZ43T404DC8E.webp", alt: "Two AAA installers smiling as they carry a new window to an opening in a brick wall", width: 900, height: 636 }, caption: "Out with the old window, in with the new" },
  { photo: { src: "https://assets.heysegment.com/site-assets/PJPYH0V4HCVT.webp", alt: "A large brick home with arched white windows and brick front steps", width: 1600, height: 927 }, caption: "Arched windows on a big brick home" },
  { photo: { src: "https://assets.heysegment.com/site-assets/Q1J4NYAV5HWK.webp", alt: "A two story brick home with white windows and a wide driveway", width: 900, height: 472 }, caption: "White windows on a two story brick home" },
];
