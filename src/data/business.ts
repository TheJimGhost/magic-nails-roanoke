import type { ImageMetadata } from "astro";

import exteriorStorefront from "../assets/shop/exterior-storefront.jpg";
import dipPowderBar from "../assets/shop/dip-powder-bar.jpg";
import spaPedicure from "../assets/shop/spa-pedicure.jpg";
import frenchTipManicure from "../assets/shop/french-tip-manicure.jpg";
import frenchManicureSet from "../assets/shop/french-manicure-set.jpg";
import glitterNailArt from "../assets/shop/glitter-nail-art.jpg";
import acrylicSet1 from "../assets/shop/acrylic-set-1.jpg";
import acrylicSet2 from "../assets/shop/acrylic-set-2.jpg";
import acrylicSet3 from "../assets/shop/acrylic-set-3.jpg";
import customNailArt from "../assets/shop/custom-nail-art.jpg";

export const SHOP_IMAGES = {
  exteriorStorefront,
  dipPowderBar,
  spaPedicure,
  frenchTipManicure,
  frenchManicureSet,
  glitterNailArt,
  acrylicSet1,
  acrylicSet2,
  acrylicSet3,
  customNailArt,
} as const;

export const BUSINESS = {
  name: "Magic Nails",
  tagline: "Brookside Shopping Center · Roanoke, VA",
  category: "Nail Salon",
  shoppingCenter: "Brookside Shopping Center",
  street: "6441 Williamson Rd",
  city: "Roanoke",
  state: "VA",
  zip: "24019",
  fullAddress: "6441 Williamson Rd, Roanoke, VA 24019",
  plusCode: "82PW+58 Roanoke, Virginia",
  phoneDisplay: "(540) 563-3031",
  phoneHref: "tel:+15405633031",
  phoneE164: "+15405633031",
  lat: 37.3354247,
  lng: -79.954165,
  rating: "4.5",
  reviewCount: 101,
  mapsUrl:
    "https://www.google.com/maps/place/Magic+nails/@37.3354247,-79.9567399,17z/data=!3m1!4b1!4m6!3m5!1s0x884d0f9a58f8c281:0x1114ae4972cc3048!8m2!3d37.3354247!4d-79.954165!16s%2Fg%2F1w6_phvv",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=6441+Williamson+Rd,+Roanoke,+VA+24019",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9590%2C37.3326%2C-79.9494%2C37.3382&layer=mapnik&marker=37.3354247%2C-79.954165",
} as const;

export interface HoursRow {
  dayIndex: number;
  label: string;
  hours: string;
  isClosed?: boolean;
}

export const HOURS_ROWS: HoursRow[] = [
  { dayIndex: 1, label: "Monday", hours: "10:00 AM – 7:00 PM" },
  { dayIndex: 2, label: "Tuesday", hours: "10:00 AM – 7:00 PM" },
  { dayIndex: 3, label: "Wednesday", hours: "10:00 AM – 7:00 PM" },
  { dayIndex: 4, label: "Thursday", hours: "10:00 AM – 7:00 PM" },
  { dayIndex: 5, label: "Friday", hours: "10:00 AM – 7:00 PM" },
  { dayIndex: 6, label: "Saturday", hours: "10:00 AM – 7:00 PM" },
  { dayIndex: 0, label: "Sunday", hours: "Closed", isClosed: true },
];

export interface CraftPillar {
  number: string;
  title: string;
  description: string;
}

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    number: "01",
    title: "Spotless, Calm Environment",
    description:
      "Regulars of 15 to 29 years return for a neat, thoroughly sanitized salon where stations, implements, and pedicure basins are kept immaculate between every visit.",
  },
  {
    number: "02",
    title: "Balanced Dip & Acrylic Shaping",
    description:
      "Using authentic SNS Gelous Color and OPI Powder Perfection, technicians take extra care with smooth Dremel refinement so every apex, curve, and French tip feels light and natural.",
  },
  {
    number: "03",
    title: "Restorative Spa Pedicures",
    description:
      "Even our classic pedicure goes beyond polish — complete with a warm mineral soak, gentle exfoliation, nourishing oil, hydrating lotion, and an unhurried lower-leg massage.",
  },
  {
    number: "04",
    title: "Warm, Responsive Team",
    description:
      "Call ahead or walk in at Brookside Shopping Center — our team communicates clearly at every step, checks shape and shade with you, and keeps your visit relaxed and welcoming.",
  },
];

export type ServiceCategory = "acrylics" | "dip" | "pedicures" | "waxing";

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  categoryLabel: string;
  badge: string;
  name: string;
  duration: string;
  description: string;
  highlights: string[];
  bookingValue: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "acrylic-full-set",
    category: "acrylics",
    categoryLabel: "Acrylics",
    badge: "Signature",
    name: "Sculpted Acrylic Full Set & Fills",
    duration: "45–60 min",
    description:
      "Custom-length square, almond, coffin, or stiletto acrylic enhancements built for sleek strength, crisp smile lines, and smooth grow-out. Pink & white French or glossy gel finish available.",
    highlights: ["Full Sets & Balance Fills", "Pink & White French Tips", "Gel Top Coat Shine"],
    bookingValue: "Sculpted Acrylic Full Set / Fill",
  },
  {
    id: "custom-nail-art",
    category: "acrylics",
    categoryLabel: "Acrylics",
    badge: "Artist Specialty",
    name: "Custom Gel Extensions & Hand-Painted Art",
    duration: "60–75 min",
    description:
      "Detailed seasonal designs, hand-painted florals, chrome & glitter accents, crisp line art, and celebratory sets crafted by Jack (Jackson) and our detail artists.",
    highlights: ["Hand-Painted Accents", "Glitter & Foil Encapsulation", "Bring Your Inspo Photo"],
    bookingValue: "Custom Nail Art & Gel Extensions",
  },
  {
    id: "sns-opi-dip",
    category: "dip",
    categoryLabel: "Dip Manicures",
    badge: "Client Favorite",
    name: "SNS & OPI Dip Powder Manicure",
    duration: "40–50 min",
    description:
      "Long-wearing, odor-free dip powder manicure featuring SNS Gelous Color and OPI Powder Perfection, carefully smoothed and refined with precision filing for a thin, natural feel.",
    highlights: ["SNS & OPI Color Wall", "Smooth Dremel Refinement", "Chip-Resistant Wear"],
    bookingValue: "SNS / OPI Dip Powder Manicure",
  },
  {
    id: "classic-gel-mani",
    category: "dip",
    categoryLabel: "Dip Manicures",
    badge: "Everyday Care",
    name: "Classic, No-Chip Gel & Men's Manicure",
    duration: "30–40 min",
    description:
      "Detailed cuticle grooming, nail shaping, hand massage, and your choice of classic lacquer, instant-cure gel polish, French finish, or natural matte buff for men.",
    highlights: ["No-Chip Gel Polish", "French Tip Finish", "Men's Manicure Welcome"],
    bookingValue: "Classic / Gel / Men's Manicure",
  },
  {
    id: "signature-spa-pedi",
    category: "pedicures",
    categoryLabel: "Spa Pedicures",
    badge: "Most Requested",
    name: "Signature Spa Pedicure",
    duration: "40–50 min",
    description:
      "Our beloved Brookside staple — warm whirlpool soak, thorough cuticle and nail care, invigorating exfoliation, soothing oil and lotion application, relaxing foot massage, and crisp polish.",
    highlights: ["Exfoliation & Callus Care", "Oil, Lotion & Massage", "Classic or Gel Polish"],
    bookingValue: "Signature Spa Pedicure",
  },
  {
    id: "deluxe-mens-pedi",
    category: "pedicures",
    categoryLabel: "Spa Pedicures",
    badge: "Restorative",
    name: "Deluxe Pedicure & Men's Spa Pedicure",
    duration: "50–60 min",
    description:
      "Extended restorative foot therapy with deep exfoliation, warm towel wrap, hydrating mask, and extra massage time — tailored equally for women and men seeking tired-foot relief.",
    highlights: ["Extended Foot & Calf Massage", "Warm Towel Finish", "Men's Pedicure Available"],
    bookingValue: "Deluxe / Men's Spa Pedicure",
  },
  {
    id: "brow-facial-waxing",
    category: "waxing",
    categoryLabel: "Waxing",
    badge: "Gentle Finish",
    name: "Eyebrow Shaping & Facial Waxing",
    duration: "15–20 min",
    description:
      "Clean, flattering brow architecture along with smooth upper lip, chin, or full-face waxing using gentle salon wax to leave skin calm and refined.",
    highlights: ["Eyebrow Shaping", "Lip & Chin Waxing", "Quick Add-On to Any Visit"],
    bookingValue: "Eyebrow & Facial Waxing",
  },
  {
    id: "mani-pedi-wax-combo",
    category: "waxing",
    categoryLabel: "Waxing",
    badge: "Complete Refresh",
    name: "Mani / Pedi & Waxing Trio",
    duration: "75–90 min",
    description:
      "Combine your manicure or dip refresh, signature spa pedicure, and eyebrow waxing in one effortless Brookside appointment.",
    highlights: ["Coordinated Nail & Brow Care", "Great Before Events", "Walk-In or Call Ahead"],
    bookingValue: "Mani / Pedi & Waxing Trio",
  },
];

export interface TeamHighlight {
  initials: string;
  name: string;
  role: string;
  note: string;
}

export const TEAM_HIGHLIGHTS: TeamHighlight[] = [
  {
    initials: "MN",
    name: "The Owner & Leadership",
    role: "29+ Years Serving Roanoke",
    note: "Praised by longtime regulars for kind, hardworking professionalism and keeping every corner of the salon neat, calm, and spotless.",
  },
  {
    initials: "JK",
    name: "Jack (Jackson)",
    role: "Creative Nail Art & Detail Specialist",
    note: "Requested across Roanoke for inventive hand-painted nail art, meticulous shaping, and checking every detail until you love your set.",
  },
  {
    initials: "TM",
    name: "Tracy, Melo & Full Crew",
    role: "Dip, Pedicure, Acrylic & Waxing Team",
    note: "Known for welcoming walk-ins smoothly, warm conversation, communicative service, and unhurried spa pedicures and dip refinements.",
  },
];

export const AMENITIES = [
  "Located in Brookside Shopping Center",
  "Accepts Walk-Ins Daily (Mon–Sat)",
  "Wheelchair Accessible Entrance",
  "Wheelchair Accessible Parking Lot",
  "Wheelchair Accessible Restroom",
  "Credit & Debit Cards Accepted",
  "SNS & OPI Dip Powder Bar",
  "Men's Manicure & Pedicure",
] as const;

export type GalleryCategory = "french-dip" | "acrylic-art" | "pedicure-salon";

export interface GalleryPhoto {
  id: string;
  category: GalleryCategory;
  image: ImageMetadata;
  label: string;
  caption: string;
  alt: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "spa-pedicure",
    category: "pedicure-salon",
    image: spaPedicure,
    label: "Mani & Spa Pedicure",
    caption: "Coordinated dusty-mauve manicure and spa pedicure finish at Magic Nails Roanoke",
    alt: "Coordinated dusty rose mauve manicure and pedicure with orchid petals at Magic Nails",
  },
  {
    id: "french-tip-manicure",
    category: "french-dip",
    image: frenchTipManicure,
    label: "French Tip & Silver Line",
    caption: "Crisp blush-pink French tip manicure accented with delicate silver metallic lines",
    alt: "Blush pink square French tip manicure with fine silver diagonal line accents",
  },
  {
    id: "acrylic-set-2",
    category: "acrylic-art",
    image: acrylicSet2,
    label: "Floral French Almond",
    caption: "Almond glossy French set finished with hand-painted white hibiscus petals and pearl dots",
    alt: "Almond pink French tip acrylic nails with hand-painted white hibiscus florals and dot accents",
  },
  {
    id: "dip-powder-bar",
    category: "french-dip",
    image: dipPowderBar,
    label: "SNS & OPI Dip Bar",
    caption: "Authentic SNS Gelous Color and OPI Powder Perfection dip systems stocked in-salon",
    alt: "SNS Gelous Color and OPI Powder Perfection dip powder jars with matching SNS nail lacquer",
  },
  {
    id: "french-manicure-set",
    category: "french-dip",
    image: frenchManicureSet,
    label: "Classic French Square",
    caption: "Clean sheer-pink square acrylic set with sharp classic white French tips",
    alt: "Clean classic square pink and white French tip manicure set",
  },
  {
    id: "acrylic-set-3",
    category: "french-dip",
    image: acrylicSet3,
    label: "Lilac Almond Dip",
    caption: "Smoothly refined soft lilac almond dip manicure with high-gloss top coat",
    alt: "Soft pastel lilac almond dip powder manicure resting over a white marble manicure table",
  },
  {
    id: "custom-nail-art",
    category: "acrylic-art",
    image: customNailArt,
    label: "Hand-Painted Seasonal Art",
    caption: "Detailed hand-painted seasonal nail art with delicate wreath, snowflakes, and ruby French tips",
    alt: "Hand-painted holiday nail art featuring candy stripe, miniature wreath, snowflake accents, and red French tips",
  },
  {
    id: "acrylic-set-1",
    category: "acrylic-art",
    image: acrylicSet1,
    label: "Cherry & Red French",
    caption: "Glossy sheer pink square set with crimson French tips and hand-painted cherry art",
    alt: "Glossy sheer pink square nails with vibrant red French tips and hand-painted cherry accent",
  },
  {
    id: "glitter-nail-art",
    category: "acrylic-art",
    image: glitterNailArt,
    label: "Silver Glitter & Sunset Art",
    caption: "Fine silver glitter square acrylics paired with miniature hand-painted coastal accent nails",
    alt: "Shimmering silver glitter square acrylic nails with colorful hand-painted tropical sunset accent art",
  },
  {
    id: "exterior-storefront",
    category: "pedicure-salon",
    image: exteriorStorefront,
    label: "Brookside Storefront",
    caption: "Magic Nails at 6441 Williamson Rd in Brookside Shopping Center — free pull-up parking",
    alt: "Illuminated Magic Nails storefront sign with phone number 540-563-3031 at 6441 Williamson Rd in Roanoke",
  },
];

export interface ClientReview {
  author: string;
  rating: number;
  date: string;
  highlight: string;
  text: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    author: "Michelle Hylton",
    rating: 5,
    date: "10 months ago",
    highlight: "29-Year Regular · Spa Pedicures",
    text: "The absolute best place to go for a pedicure! I have been coming here for 29 years and would never want to go anywhere else! Very clean and extremely friendly and caring! Couldn't recommend highly enough!!!",
  },
  {
    author: "Latoria Overstreet",
    rating: 5,
    date: "a year ago",
    highlight: "Responsive Walk-In Seating",
    text: "First time coming to this nail salon and it won't be my last. I called this morning to see if they take walk-ins, and they did and told me to come in 30 minutes. I got there and from beginning to end it was just a good time. Tracy and Melo are hilarious. It was so inviting I can't wait to see what we do next time with my nails!!! Thank you guys for a great experience.",
  },
  {
    author: "Megan Adams",
    rating: 5,
    date: "3 years ago",
    highlight: "Creative Nail Art by Jack",
    text: "I have been coming here for the past few months and Jack NEVER disappoints. He is so creative and detailed. I highly recommend Magic Nails!! Ask for Jack for amazing designs!",
  },
  {
    author: "Kylei Edwards",
    rating: 5,
    date: "10 months ago",
    highlight: "Mani / Pedi & Waxing",
    text: "Love love this place. They do so great with my Mani / pedi and waxing. Will come back soon!!!!",
  },
  {
    author: "Kim Mcinnis",
    rating: 5,
    date: "3 years ago",
    highlight: "15+ Years of Care",
    text: "I have been going to Magic Nails for over 15 years… the Owner is kind and professional! She is a hard worker. Everyone there is good !! Jack is top knotch with manicure/nail creativity art!",
  },
  {
    author: "Lhea Lessard",
    rating: 5,
    date: "3 years ago",
    highlight: "Client-First Precision",
    text: "Jackson is the absolute best at what he does. He's not only exceptional at his craft, he focuses on client satisfaction, and strives for perfection! Everyone here is so kind. I will never go anywhere else.",
  },
];

export const BOOKING_SERVICES = SERVICES.map((s) => s.bookingValue);

export const TECHNICIANS = [
  "First Available Technician",
  "Jack / Jackson (Nail Art & Shaping)",
  "Tracy",
  "Melo",
] as const;
