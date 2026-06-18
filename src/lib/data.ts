export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  accent: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Nimbus Headphones",
    category: "Audio",
    price: 189,
    rating: 4.9,
    image: "🎧",
    accent: "from-orange-400 via-rose-500 to-fuchsia-600",
    description: "Spatial audio headphones with a 40-hour battery.",
  },
  {
    id: 2,
    name: "Pulse Smartwatch",
    category: "Wearables",
    price: 249,
    rating: 4.8,
    image: "⌚",
    accent: "from-cyan-400 via-sky-500 to-blue-700",
    description: "Health tracking, GPS, and week-long battery life.",
  },
  {
    id: 3,
    name: "Arc Mechanical Keyboard",
    category: "Workspace",
    price: 159,
    rating: 4.7,
    image: "⌨️",
    accent: "from-violet-500 via-indigo-500 to-blue-700",
    description: "Low-profile tactile keys built for all-day typing.",
  },
  {
    id: 4,
    name: "Glide Wireless Mouse",
    category: "Workspace",
    price: 79,
    rating: 4.6,
    image: "🖱️",
    accent: "from-emerald-400 via-teal-500 to-cyan-600",
    description: "Precise multi-device mouse with silent clicks.",
  },
  {
    id: 5,
    name: "Volt Power Bank",
    category: "Travel",
    price: 69,
    rating: 4.8,
    image: "🔋",
    accent: "from-amber-400 via-orange-500 to-red-500",
    description: "20,000mAh fast-charging power bank for mobile work.",
  },
  {
    id: 6,
    name: "Focus Webcam",
    category: "Streaming",
    price: 129,
    rating: 4.5,
    image: "📷",
    accent: "from-lime-400 via-green-500 to-emerald-700",
    description: "4K webcam with auto-framing and low-light support.",
  },
  {
    id: 7,
    name: "Echo Mini Speaker",
    category: "Audio",
    price: 99,
    rating: 4.4,
    image: "🔊",
    accent: "from-pink-400 via-rose-500 to-red-600",
    description: "Portable speaker with punchy bass and IPX7 rating.",
  },
  {
    id: 8,
    name: "Aero Carry Sleeve",
    category: "Travel",
    price: 49,
    rating: 4.6,
    image: "💼",
    accent: "from-slate-400 via-slate-600 to-slate-900",
    description: "Minimal sleeve with storage for chargers and pens.",
  },
];
