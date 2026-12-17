export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  product: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Suman Shrestha",
    location: "Baneshwor, Kathmandu",
    quote:
      "We ordered a modular sectional for our new apartment and it fit the corner perfectly. The team measured everything themselves and the delivery was right on schedule.",
    product: "Flexible Modular Sectional",
    rating: 5,
  },
  {
    id: "t2",
    name: "Anita Gurung",
    location: "Lalitpur",
    quote:
      "The Chesterfield we bought looks exactly like the showroom sample, if not better. The tufting is neat and the wood frame feels solid, not hollow like cheaper imports.",
    product: "Royal Chesterfield Collection",
    rating: 5,
  },
  {
    id: "t3",
    name: "Rajendra Karki",
    location: "Balaju, Kathmandu",
    quote:
      "Since the workshop is close to our house, we visited before ordering and saw the frames being built. That gave us real confidence before spending on a big sofa set.",
    product: "Modern L-Shape Corner Sofa",
    rating: 5,
  },
  {
    id: "t4",
    name: "Prashanti Maharjan",
    location: "Kirtipur",
    quote:
      "Price was fair compared to showrooms in the city, and there was no pressure to buy on the spot. We used WhatsApp for the whole conversation, very convenient.",
    product: "Royal Chesterfield Collection",
    rating: 4,
  },
];
