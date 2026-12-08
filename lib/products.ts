export type Category = "tops" | "bottoms" | "sets" | "outerwear";

export type Colour = { name: string; hex: string; image?: string };

export type Product = {
  slug: string;
  name: string;
  category: Category;
  blurb: string;
  description: string;
  colours: Colour[];
  sizes: string[];
  images: string[];
  features: string[];
  isNew?: boolean;
};

export const categories: { id: Category; label: string; image: string; line: string }[] = [
  { id: "tops", label: "Tops", image: "/media/steezy-jersey-street.webp", line: "Jerseys, tees and sleeveless cuts." },
  { id: "bottoms", label: "Bottoms", image: "/media/steez-tank-lean.webp", line: "Wide legs and long drawstrings." },
  { id: "sets", label: "Sets", image: "/media/grey-tracksuit-rooftop-duo.webp", line: "Matching pieces, top to bottom." },
  { id: "outerwear", label: "Outerwear", image: "/media/khaki-set-standing.webp", line: "Denim and workwear jackets." },
];

const S = ["S", "M", "L", "XL", "XXL"];
const m = (f: string) => `/media/${f}.webp`;

export const products: Product[] = [
  {
    slug: "steezy-jersey",
    name: "Steezy Jersey",
    category: "tops",
    isNew: true,
    blurb: "A mesh-panel jersey with the STEEZY script across the chest.",
    description:
      "Our signature jersey. Boxy through the body with contrast panels and shoulder piping, the STEEZY script across the chest and a woven O3 tab at the hem. Wear it loose over jorts or tucked into wide pants.",
    colours: [
      { name: "Navy / Aqua", hex: "#1d2a44", image: m("steezy-jersey-navy-flat") },
      { name: "Black / Blue", hex: "#111111", image: m("steezy-jersey-black-flat") },
      { name: "Grey / Blue", hex: "#6b6e73", image: m("steezy-tee-grey-street") },
    ],
    sizes: S,
    images: [m("steezy-jersey-navy-flat"), m("steezy-jersey-street"), m("steezy-jersey-black-flat"), m("steezy-jersey-street-2"), m("steezy-tee-grey-street")],
    features: ["Boxy, dropped-shoulder fit", "Contrast colour-block panels", "Printed STEEZY chest script", "Woven O3 hem tab"],
  },
  {
    slug: "block-tee",
    name: "Block Tee",
    category: "tops",
    isNew: true,
    blurb: "A two-tone heavyweight tee with the triple-bolt patch.",
    description:
      "A heavyweight tee split in two blocks of colour, finished with our embroidered triple-bolt patch on the chest. Simple, loud and made to last.",
    colours: [
      { name: "Red / Black", hex: "#c8191e", image: m("block-tee-red-flat") },
      { name: "Red / Grey", hex: "#8a8a8a", image: m("redgrey-tee-street") },
    ],
    sizes: S,
    images: [m("block-tee-red-flat"), m("redgrey-tee-street")],
    features: ["Heavyweight cotton jersey", "Two-tone colour block", "Embroidered triple-bolt patch", "Ribbed crew neck"],
  },
  {
    slug: "steez-sleeveless-tee",
    name: "Steez Sleeveless Tee",
    category: "tops",
    isNew: true,
    blurb: "An oversized cut-off tee with the winged STEEZ print.",
    description:
      "An oversized tee with the sleeves cut away and raw edges left showing. The winged STEEZ wordmark sits across the chest in red. It looks best with our wide drawstring pants.",
    colours: [{ name: "White / Red", hex: "#f3f1ec" }],
    sizes: S,
    images: [m("steez-tank-portrait"), m("steez-tank-closeup-duo"), m("steez-tank-couple"), m("steez-tank-bollard"), m("steez-tank-couple-red")],
    features: ["Oversized, cut-off sleeves", "Raw-edge hem", "Red winged STEEZ print", "Unisex fit"],
  },
  {
    slug: "always-stay-steezy-tee",
    name: "Always Stay Steezy Tee",
    category: "tops",
    blurb: "The STEEZ logo on the front and our motto on the back.",
    description:
      "The STEEZ wordmark sits on the front and ALWAYS STAY STEEZY runs down the back in distressed red letters. It's our motto, worn out loud.",
    colours: [
      { name: "White / Red", hex: "#f3f1ec" },
      { name: "Black / White", hex: "#111111", image: m("always-stay-steezy-backs") },
    ],
    sizes: S,
    images: [m("always-stay-steezy-pair"), m("always-stay-steezy-backs"), m("steezy-girl-closeup")],
    features: ["Front and back print", "Distressed back lettering", "Sleeveless, boxy fit", "Unisex fit"],
  },
  {
    slug: "steezy-girl-tee",
    name: "Steezy Girl Tee",
    category: "tops",
    blurb: "A fitted baby tee with the bubble STEEZY GIRL graphic.",
    description:
      "A fitted baby tee with the STEEZY GIRL bubble graphic in red and pink. Wear it with the wide pants or the raw-edge shorts.",
    colours: [{ name: "White", hex: "#f3f1ec" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [m("steezy-girl-tee-street"), m("steezy-girl-closeup"), m("steezy-girl-red-pants")],
    features: ["Fitted baby-tee cut", "Bubble graphic print", "Soft cotton jersey", "Pairs with the red pants"],
  },
  {
    slug: "caution-tank",
    name: "Caution Tank",
    category: "tops",
    blurb: "A washed grey tank with the 'Caution: Authentic Energy' graphic.",
    description:
      "A washed grey tank with a hazard-tape graphic and the line CAUTION: AUTHENTIC ENERGY. Built for impact.",
    colours: [{ name: "Washed Grey", hex: "#7c7f83" }],
    sizes: S,
    images: [m("caution-tank-street")],
    features: ["Washed, lived-in finish", "Front graphic print", "Relaxed fit", "Wide armholes"],
  },
  {
    slug: "striped-tee",
    name: "Striped Panel Tee",
    category: "tops",
    blurb: "A wide-stripe tee in black, white and grey.",
    description: "A relaxed tee in wide black, white and grey stripes. Wear it with jorts and you're set.",
    colours: [{ name: "Mono Stripe", hex: "#d9d9d9" }],
    sizes: S,
    images: [m("striped-tee-jorts-street")],
    features: ["Wide-stripe knit", "Relaxed fit", "Ribbed neckline"],
  },
  {
    slug: "wide-drawstring-pants",
    name: "Wide Drawstring Pants",
    category: "bottoms",
    isNew: true,
    blurb: "Wide-leg pants in bright red with long white drawstrings.",
    description:
      "Wide-leg pants cut in a bright red with extra-long white drawstrings and the triple-bolt oval patch on the pocket. They're the base of the red collection.",
    colours: [{ name: "Steez Red", hex: "#d4161c" }],
    sizes: S,
    images: [m("steez-tank-lean"), m("steez-tank-pair-bag"), m("steez-tank-bag-duo"), m("steez-tank-duo")],
    features: ["Wide, floor-skimming leg", "Extra-long drawstrings", "Triple-bolt oval patch", "Deep side pockets"],
  },
  {
    slug: "raw-edge-shorts",
    name: "Raw-Edge Shorts",
    category: "bottoms",
    blurb: "Long red shorts with raw hems and drawstrings.",
    description: "The red pants cut down to below the knee. They keep the raw hems and long drawstrings and are made for the heat.",
    colours: [{ name: "Steez Red", hex: "#d4161c" }],
    sizes: S,
    images: [m("steez-tee-red-shorts"), m("red-crew-curb")],
    features: ["Below-knee length", "Raw-edge hems", "Long drawstrings"],
  },
  {
    slug: "red-zip-hoodie-set",
    name: "Raw-Edge Zip Hoodie",
    category: "sets",
    blurb: "A red zip hoodie with raw seams. Wear it with the wide pants.",
    description:
      "A full-zip hoodie in Steez Red with exposed raw seams and a deep hood. Wear it with the wide drawstring pants for the full red set.",
    colours: [{ name: "Steez Red", hex: "#d4161c" }],
    sizes: S,
    images: [m("red-zip-hoodie-duo"), m("red-crew-wall"), m("red-crew-rocks"), m("red-crew-rocks-2")],
    features: ["Full-length zip", "Exposed raw seams", "Deep hood", "Matches the wide pants"],
  },
  {
    slug: "panel-tracksuit",
    name: "Panel Tracksuit",
    category: "sets",
    isNew: true,
    blurb: "A heavyweight hoodie and wide jogger with seam panels. Comes in three colours.",
    description:
      "A heavyweight fleece hoodie and wide jogger with seam panels and the lightning mark on the leg. It comes in Charcoal, Blush and Denim Blue.",
    colours: [
      { name: "Charcoal", hex: "#4a4b4e", image: m("grey-tracksuit-rooftop-duo") },
      { name: "Blush", hex: "#e8b4c0", image: m("pink-tracksuit-poolside") },
      { name: "Denim Blue", hex: "#3d5c9a", image: m("blue-tracksuit-court-1") },
    ],
    sizes: S,
    images: [m("grey-tracksuit-rooftop-duo"), m("pink-tracksuit-poolside"), m("blue-tracksuit-court-1"), m("grey-tracksuit-wall-sit"), m("pink-tracksuit-pool"), m("blue-tracksuit-court-3")],
    features: ["Heavyweight brushed fleece", "Panelled seams", "Wide, stacked jogger", "Sold as a set"],
  },
  {
    slug: "stitched-denim-set",
    name: "Stitched Denim Set",
    category: "outerwear",
    blurb: "A black denim jacket and pants with contrast stitching.",
    description:
      "A black denim jacket and pants traced with white contrast stitching, with a chevron yoke on the back. Wear them together or apart.",
    colours: [{ name: "Black", hex: "#141414" }],
    sizes: S,
    images: [m("stitched-denim-jacket-back"), m("stitched-denim-set-collage"), m("denim-collage-black-grey")],
    features: ["Rigid black denim", "White contrast stitching", "Chevron back yoke", "Jacket and pants"],
  },
  {
    slug: "lightning-denim-set",
    name: "Lightning Denim Set",
    category: "outerwear",
    blurb: "A grey denim set with black panels and lightning embroidery.",
    description:
      "A grey denim set with black panels and embroidered lightning bolts on the chest and leg. It's the O3 mark, worn head to toe.",
    colours: [{ name: "Grey / Black", hex: "#6f7277" }],
    sizes: S,
    images: [m("grey-denim-set-collage"), m("denim-collage-black-grey"), m("denim-khaki-jackets")],
    features: ["Washed grey denim", "Black contrast panels", "Lightning-bolt embroidery", "Jacket and pants"],
  },
  {
    slug: "workwear-jacket",
    name: "Pleated Workwear Set",
    category: "outerwear",
    blurb: "A khaki twill jacket with a red collar, sold with matching pants.",
    description:
      "A khaki twill jacket with pleated chevron details, a red collar and red side panels, sold with matching wide pants. It's built for impact.",
    colours: [{ name: "Khaki / Red", hex: "#c9b48e" }],
    sizes: S,
    images: [m("khaki-jacket-closeup"), m("khaki-set-standing"), m("khaki-jacket-collage"), m("denim-khaki-jackets")],
    features: ["Cotton twill", "Pleated chevron details", "Red collar and panels", "Jacket and pants"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const byCategory = (c: Category) => products.filter((p) => p.category === c);
export const categoryLabel = (c: Category) => categories.find((x) => x.id === c)?.label ?? c;
