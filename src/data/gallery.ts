import { img } from "./images";

export interface GalleryItem {
  id: string;
  title: string;
  room: string;
  image: string;
  tall?: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Chesterfield in a Warm Reading Corner",
    room: "Living Room",
    image: img("chesterfield", { w: 1400 }),
    tall: true,
  },
  {
    id: "g2",
    title: "L-Shape Sofa Beside a Picture Window",
    room: "Apartment Lounge",
    image: img("lShapeWindow", { w: 1400 }),
  },
  {
    id: "g3",
    title: "Modular Sectional for Movie Nights",
    room: "Family Room",
    image: img("sectionalGray", { w: 1400 }),
  },
  {
    id: "g4",
    title: "Cozy Sectional With Layered Textiles",
    room: "Living Room",
    image: img("cozyBrown", { w: 1400 }),
    tall: true,
  },
  {
    id: "g5",
    title: "Television Lounge With Deep Seating",
    room: "Family Room",
    image: img("cozyTv", { w: 1400 }),
  },
  {
    id: "g6",
    title: "Chesterfield Detail — Button Tufting",
    room: "Detail",
    image: img("chesterfield", { w: 1200, q: 85 }),
  },
  {
    id: "g7",
    title: "Corner Configuration for Compact Rooms",
    room: "Apartment Lounge",
    image: img("lShapeWindow", { w: 1200 }),
  },
  {
    id: "g8",
    title: "Modular Layout, Reconfigured",
    room: "Living Room",
    image: img("sectionalGray", { w: 1200, q: 85 }),
    tall: true,
  },
];
