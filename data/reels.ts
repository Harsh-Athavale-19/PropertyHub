// data/reels.ts
// Reels/Shorts section ka static data. Naya video add karna ho toh bas array mein entry daal do.
// Future mein agar reels DB/CMS se aane lage, toh sirf yeh file service call se replace hogi —
// Slider/Card/Modal kuch bhi touch nahi karna padega.

export interface Reel {
  id: number;
  title: string;
  tag: string;
  /** YouTube Shorts URL, YouTube watch URL, ya direct .mp4/.webm video URL */
  url: string;
  /** Optional — khaali chhodo toh YouTube thumbnail apne aap use ho jayegi */
  thumb: string;
}

export const REELS: Reel[] = [
  {
    id: 1,
    title: "Is Now the Right Time to Buy Property?",
    tag: "Buying Guide",
    url: "https://www.youtube.com/shorts/CyvkCXsy-y4",
    thumb:
      "/assets/images/shorts-thumbnail/is-now-the-right-time-to-buy-property.png",
  },
  {
    id: 2,
    title: "Upcoming Infrastructure Projects in Navi Mumbai",
    tag: "Infrastructure Update",
    url: "https://www.youtube.com/shorts/CyvkCXsy-y4",
    thumb:
      "/assets/images/shorts-thumbnail/navi-mumbai-infrastructure-growth-spotlight.png",
  },
  {
    id: 3,
    title: "Navi Mumbai Real Estate Growth",
    tag: "Market Insights",
    url: "https://www.youtube.com/shorts/CyvkCXsy-y4",
    thumb: "/assets/images/shorts-thumbnail/navi-mumbai-real-estate-growth.png",
  },
  {
    id: 4,
    title: "Rent vs Buy – Which Is Better in 2026?",
    tag: "Property Advice",
    url: "https://www.youtube.com/shorts/CyvkCXsy-y4",
    thumb:
      "/assets/images/shorts-thumbnail/rent-vs-buy-2026-housing-choice.png",
  },
  {
    id: 5,
    title: "Top 5 Areas in Navi Mumbai with Higher Rental Demand",
    tag: "Investment Guide",
    url: "https://www.youtube.com/shorts/CyvkCXsy-y4",
    thumb: "/assets/images/shorts-thumbnail/top-5-navi-mumbai-areas.png",
  },
  {
    id: 6,
    title: "Hidden Costs of Buying a New Flat",
    tag: "Buying Guide",
    url: "https://www.youtube.com/shorts/CyvkCXsy-y4",
    thumb:
      "/assets/images/shorts-thumbnail/hidden-costs-of-buying-a-new-flat.png",
  },
  {
    id: 7,
    title: "Why Privacy Is the New Status Symbol in Housing?",
    tag: "Luxury Living",
    url: "https://www.youtube.com/shorts/CyvkCXsy-y4",
    thumb:
      "/assets/images/shorts-thumbnail/luxury-balcony-privacy-at-sunset.png",
  },
];
