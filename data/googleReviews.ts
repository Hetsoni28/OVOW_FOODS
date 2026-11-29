/**
 * Hand-picked excerpts from OVOW FOODS' public Google reviews.
 * Names are shortened (first name + initial) for the reviewers' privacy, and every
 * card links back to the Google listing where the full reviews live.
 * NOT used in structured data — Google doesn't allow a business's own reviews there.
 * Update the rating/count in lib/config.ts (googleRating) when they change.
 */
export interface GoogleReview {
  name: string;
  localGuide?: boolean;
  text: string;
  dish?: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Pooja P.",
    text: "The Cheese Butter Masala was creamy, rich, and full of flavour, while the Dal Makhani was smooth, delicious, and perfectly seasoned.",
    dish: "Cheese Butter Masala · Dal Makhani",
  },
  {
    name: "Harish P.",
    text: "The smoky clay-pot flavour of the Matka Biryani paired with the rich, melt-in-mouth paneer sabji is pure comfort on a plate.",
    dish: "Dum Matka Biryani",
  },
  {
    name: "Ankit D.",
    localGuide: true,
    text: "I saw a family recommend OVOW on Facebook, so I ordered today and the experience was really good. The food quality, quantity, packaging — everything.",
  },
  {
    name: "Sanjay G.",
    text: "I tried Paneer Makhmali and it was so yummy. Now I am eager to taste their bestseller, the Matka Dum Biryani.",
    dish: "Paneer Makhmali",
  },
  {
    name: "Shivraj V.",
    text: "One of the best homemade Punjabi food I've had. Authentic taste with perfectly balanced spices — no extra oil or heavy masala.",
  },
  {
    name: "Arya P.",
    text: "We love the crunch and texture of the dum biryani. The sabji was very delicious and rich in flavour, and the quantity was good enough for my family.",
    dish: "Dum Biryani",
  },
  {
    name: "Naineel S.",
    text: "Feels really healthy, clean and safe delivery. Their matka dishes are amazing, and the Jain food is also really good!",
  },
  {
    name: "Krishna P.",
    text: "I ordered from Canada for both of my families in India, and they all loved the food. Delicious, fresh, and made with so much care.",
  },
  {
    name: "Raj S.",
    text: "Authentic Punjabi taste with premium quality. Dal Makhani & butter roti were absolutely delicious — freshly cooked, hygienic and perfectly delivered.",
    dish: "Dal Makhani",
  },
  {
    name: "Priyanka M.",
    text: "The food was delicious, the packaging was great and the delivery hassle-free. If you want quality Punjabi food, order from OVOW.",
  },
  {
    name: "Anuradha M.",
    text: "Really yummy food — like ghar ka khana.",
  },
  {
    name: "Nakul S.",
    text: "Very yummy food. It's really hygienic and the packing is amazing.",
  },
];
