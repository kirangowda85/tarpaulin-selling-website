import type { ColorOption, GsmOption, Product } from "./types";

export const WHATSAPP_NUMBER = "919999999999";

export const gsmOptions: GsmOption[] = [
  { id: 1, value: 90, label: "90 GSM Light Duty", pricePerSqFt: 7.5 },
  { id: 2, value: 120, label: "120 GSM Utility", pricePerSqFt: 9 },
  { id: 3, value: 150, label: "150 GSM Standard", pricePerSqFt: 11 },
  { id: 4, value: 200, label: "200 GSM Heavy Duty", pricePerSqFt: 14 },
  { id: 5, value: 250, label: "250 GSM Industrial", pricePerSqFt: 18 }
];

export const colors: ColorOption[] = [
  { id: 1, name: "Royal Blue", hexCode: "#155EEF" },
  { id: 2, name: "Forest Green", hexCode: "#15803D" },
  { id: 3, name: "Signal Yellow", hexCode: "#FACC15" },
  { id: 4, name: "Graphite Black", hexCode: "#18181B" },
  { id: 5, name: "Silver Grey", hexCode: "#A1A1AA" }
];

export const products: Product[] = [
  {
    id: 1,
    name: "HDPE Waterproof Tarpaulin",
    category: "Waterproof Covers",
    description: "Heat-sealed industrial HDPE tarpaulin for trucks, storage yards, and monsoon protection.",
    basePrice: 899,
    image: "https://images.unsplash.com/photo-1605217613423-0a61bd0b8f85?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1605217613423-0a61bd0b8f85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1530982011887-3cc11cc85693?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: ["Royal Blue", "Forest Green", "Silver Grey"],
    gsmOptions: [120, 150, 200, 250],
    sizes: ["9 x 12 ft", "12 x 18 ft", "15 x 21 ft", "18 x 24 ft"],
    specs: ["HDPE woven fabric", "UV stabilized", "Heat-sealed edges", "Aluminium eyelets"],
    popular: true
  },
  {
    id: 2,
    name: "Truck Body Tarpaulin",
    category: "Transport Covers",
    description: "Reinforced truck cover with rope-ready seams and weather-resistant coating.",
    basePrice: 1499,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: ["Royal Blue", "Graphite Black", "Signal Yellow"],
    gsmOptions: [150, 200, 250],
    sizes: ["16 x 20 ft", "18 x 24 ft", "20 x 30 ft"],
    specs: ["Double stitched border", "High tear resistance", "Rust-proof eyelets", "Transport grade finish"],
    popular: true
  },
  {
    id: 3,
    name: "Agriculture Pond Liner Sheet",
    category: "Agriculture",
    description: "Durable agricultural covering for crop protection, temporary pond lining, and farm storage.",
    basePrice: 1199,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: ["Forest Green", "Silver Grey", "Royal Blue"],
    gsmOptions: [120, 150, 200],
    sizes: ["12 x 15 ft", "18 x 24 ft", "24 x 30 ft"],
    specs: ["Water-resistant coating", "Flexible folding", "Farm-grade polymer", "Easy wash surface"]
  },
  {
    id: 4,
    name: "Construction Site Cover",
    category: "Construction",
    description: "Tough site cover for cement bags, steel, machinery, scaffolding, and open material storage.",
    basePrice: 1699,
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: ["Graphite Black", "Signal Yellow", "Royal Blue"],
    gsmOptions: [150, 200, 250],
    sizes: ["15 x 18 ft", "18 x 30 ft", "24 x 36 ft"],
    specs: ["Abrasion resistant", "Industrial weave", "Corner reinforcement", "All-weather usage"]
  }
];

