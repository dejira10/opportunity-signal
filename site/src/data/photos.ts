/**
 * Every picture on the site.
 *
 * `scenery` is AI made: the coast around Mobile, used only as backgrounds and
 * never shown as the company's work. Everything in `work` is a real Elkins
 * project photo from their own website's gallery.
 */
export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const asset = (id: string, alt: string, width: number, height: number): Photo => ({
  src: `https://assets.heysegment.com/site-assets/${id}`,
  alt,
  width,
  height,
});

const scenery = {
  heroBay: asset("B6J4Z1H2H30B.webp", "Live oaks with Spanish moss beside a long pier on Mobile Bay at sunset", 2048, 1152),
  oakStreet: asset("5SSGYSTN4SQR.webp", "Live oaks arching over a street lined with pink azaleas", 2048, 1152),
  marshDusk: asset("8MHDMCFCBR1Q.webp", "A coastal marsh and still creek under an orange evening sky", 2048, 1152),
  gulfBeach: asset("3QZ2J2VEQJZG.webp", "Sea oats on white dunes beside the green Gulf", 2048, 1152),
};

export const photos = {
  ...scenery,
  vinylSiding: asset("4EQY1V2SWX02.webp", "Cottage side wall in new gray green vinyl siding beside a white columned porch", 960, 768),
  fiberCement: asset("602H9AJP3QCB.webp", "House wall in new wide gray lap siding with darker trim", 960, 720),
  windows: asset("M53PJN7NEQ39.webp", "White house with tall bay windows and a screened front porch", 960, 720),
  soffit: asset("MBC421SP2MDD.webp", "Finished roof edge and trim running above a row of garage doors", 540, 720),
  gutters: asset("CGE4XJWKGGMV.webp", "Gutter and downspout matched to the trim on a white brick house", 960, 720),
  screenRoom: asset("5BEXC4KCERM0.webp", "Tall screen room above a wood deck on the back of a white brick home", 960, 720),
  hurricane: asset("J0F6S00FA2WA.webp", "White home with rows of windows facing a fenced pool", 960, 720),
  porch: asset("8BTR8B02CEHC.webp", "Raised porch with square columns, dark handrails and stairs", 960, 720),
  who: asset("0TW3VFJ1GDS7.webp", "White cottage with dark shutters and a full front porch under an oak", 960, 720),
  why: [asset("DZF1K4QPD90P.webp", "Two story farmhouse with new pale blue siding and a deep front porch", 646, 720), asset("5Q76CJZX5T41.webp", "White glass sun room built off the back of a house", 960, 720)] as [Photo, Photo],
};

/** The same wall or the same house, before and after. */
export const beforeAfter: { before: Photo; after: Photo; title: string; caption: string }[] = [
  { before: asset("QNG5EHG05WDQ.webp", "Old Victorian house with worn gray wood siding and missing trim", 960, 720), after: asset("0GQYDX9B54H3.webp", "The same Victorian house with new pale blue siding and white trim", 960, 794), title: "The Victorian", caption: "Worn wood and bare trim, finished in pale blue siding" },
  { before: asset("QMMAEMMV3V4B.webp", "Back of a house with tan wood panel siding", 960, 720), after: asset("XM1CKZTN3S0K.webp", "The same house covered in new white siding", 960, 720), title: "The tan cottage", caption: "Wood panels covered in clean white siding" },
  { before: asset("64PCQJVVW3X0.webp", "Gable end of a house with old red wood siding", 960, 720), after: asset("7NHVH6Y0HF11.webp", "The same gable end in new gray lap siding", 960, 720), title: "The red gable", caption: "Tired red wood, now gray lap siding" },
];

export const work: (Photo & { caption: string })[] = [
  { ...asset("AH3Q55TBVZ13.webp", "Back of a two story house with new gray siding and two levels of porches", 960, 720), caption: "New siding on every level of a two porch house" },
  { ...asset("AK7T2KG0R38G.webp", "Dark wood porch ceiling with a fan and recessed lights", 960, 720), caption: "A wood porch ceiling with a fan and lights" },
  { ...asset("3797J1VC3RDR.webp", "Glass enclosed porch wrapping the corner of a white house", 960, 720), caption: "A glass porch that wraps the corner" },
  { ...asset("G77SQ4DWHZG9.webp", "Covered patio with columns beside a swimming pool", 960, 720), caption: "Shade by the pool" },
  { ...asset("QD0V040FSWKD.webp", "Wide screen wall on a back porch", 960, 720), caption: "Screen room, floor to ceiling" },
  { ...asset("5V7EFQKDMND1.webp", "Brick and siding cottage with white porch columns and a green lawn", 960, 720), caption: "Cottage with fresh siding and trim" },
  { ...asset("DWGAS52VVV38.webp", "White home with new siding and a curved front walk", 960, 720), caption: "White siding, white trim, no paint cans" },
  { ...asset("XE1V9YXP4KTG.webp", "Two tone deck built around a hot tub", 960, 720), caption: "A two tone deck around the hot tub" },
];
