/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GalleryItem, Amenity, Attraction, Review, FloorPlan } from './types';

export const VILLA_NAME = "Villa Aura Celeste";
export const VILLA_TAGLINE = "An Exquisite 5 BHK Private Pool Sanctuary in Uluwatu";
export const VILLA_LOCATION = "Azure Cliffs, Uluwatu, Bali";
export const VILLA_PRICE_NIGHT = 850; // In USD
export const VILLA_PRICE_NIGHT_INR = 70000; // Indian Rupees alternative representation
export const VILLA_CURRENCY = "$";

export const VILLA_STATS = [
  { label: "Bedrooms", value: "5 Suite Rooms", icon: "Bed" },
  { label: "Bathrooms", value: "6 Full Baths", icon: "Bath" },
  { label: "Private Pool", value: "25m Infinity Pool", icon: "Droplet" },
  { label: "Property Area", value: "6,500 Sq Ft", icon: "Maximize" },
  { label: "Staff", value: "Personal Chef & Butler", icon: "Users" },
  { label: "Capacity", value: "Up to 12 Guests", icon: "UserCheck" }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "ext-1",
    url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=85",
    title: "Celestial Architecture at Sunset",
    category: "exterior",
    description: "The striking contemporary design of Villa Aura Celeste featuring glass facades and golden lighting against a dramatic sunset."
  },
  {
    id: "pool-1",
    url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=85",
    title: "Azure Infinity Pool",
    category: "pool",
    description: "A gorgeous 25-meter infinity pool overlooking the ocean, framed by premium sunloungers and tropical trees."
  },
  {
    id: "living-1",
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    title: "Double-Height Grand Salon",
    category: "living",
    description: "Expansive light-filled living area with elegant plush seating, custom gold metal accents, and glass doors opening to the pool."
  },
  {
    id: "bed-1",
    url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
    title: "Presidential Master Suite",
    category: "bedroom",
    description: "Features a king-size plush bed, premium hardwood floors, automated drapes, and an expansive walk-out deck facing the ocean."
  },
  {
    id: "living-2",
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
    title: "Gourmet Dining Lounge",
    category: "living",
    description: "Solid marble 10-seater dining table flanked by designer lighting and direct views of the illuminated outdoor gardens."
  },
  {
    id: "pool-2",
    url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=85",
    title: "Nightpool & Deck Lounge",
    category: "pool",
    description: "Dramatic evening illumination casting serene blue hues over the pool deck and outdoor floating cabanas."
  },
  {
    id: "bed-2",
    url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
    title: "Tropical Sanctuary Suite",
    category: "bedroom",
    description: "One of the four secondary suites, boasting private terrace access, bespoke linens, and minimalist high-end furnishings."
  },
  {
    id: "well-1",
    url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=85",
    title: "Oasis Master Ensuite Bathroom",
    category: "wellness",
    description: "Freestanding stone bathtub with custom gold-finished hardware, looking out onto a private lush garden atrium."
  },
  {
    id: "well-2",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
    title: "Professional Chef's Kitchen",
    category: "wellness",
    description: "Fully-integrated professional kitchen featuring state-of-the-art appliances, custom cabinetry, and a walk-in cold room."
  }
];

export const AMENITIES: Amenity[] = [
  {
    id: "am-1",
    name: "25m Infinity Pool",
    description: "Olympic-grade temperature controlled swimming pool with a shallow sun-deck and integrated spa jets.",
    iconName: "Droplet"
  },
  {
    id: "am-2",
    name: "Smart Automation",
    description: "Centralized iPads managing custom ambient lighting, Sonos sound-fields, AC, and motorized blackout blinds.",
    iconName: "Cpu"
  },
  {
    id: "am-3",
    name: "Private Wellness Spa",
    description: "Private steam room, Finnish sauna, and a massage room with visiting top-tier therapists.",
    iconName: "Heart"
  },
  {
    id: "am-4",
    name: "Chef & Butler Team",
    description: "Our dedicated on-site professional chef and butler curate customized meals and service 24 hours a day.",
    iconName: "Sparkles"
  },
  {
    id: "am-5",
    name: "Gourmet Outdoor BBQ",
    description: "Premium Argentine grill, outdoor teppanyaki counter, and a fully stocked marble cocktail bar.",
    iconName: "Flame"
  },
  {
    id: "am-6",
    name: "Private Cinema",
    description: "Acoustically optimized acoustic screening room with 4K laser projector and reclining Italian leather loungers.",
    iconName: "Tv"
  },
  {
    id: "am-7",
    name: "Fully-Equipped Gym",
    description: "State-of-the-art TechnoGym cardiovascular gear, free-weights, and yoga mats for sun-deck sessions.",
    iconName: "Activity"
  },
  {
    id: "am-8",
    name: "High-Speed Wi-Fi",
    description: "Secure ultra-fast enterprise-grade fiber network (up to 500 Mbps) with 100% coverage across the entire estate.",
    iconName: "Wifi"
  }
];

export const ATTRACTIONS: Attraction[] = [
  {
    id: "att-1",
    name: "Uluwatu Cliffside Temple",
    distance: "3.2 km",
    duration: "7 mins drive",
    category: "heritage",
    description: "An ancient sea temple perched 70 meters high on a sheer limestone cliff, offering historic architecture and iconic sunsets.",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "att-2",
    name: "Bingin Surf Beach",
    distance: "1.5 km",
    duration: "4 mins drive",
    category: "beach",
    description: "A hidden bohemian sandy enclave featuring world-class surf breaks, beachfront restaurants, and clear turquoise waters.",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "att-3",
    name: "Savaya Luxury Dayclub",
    distance: "5.1 km",
    duration: "12 mins drive",
    category: "dining",
    description: "An ultra-premium cliffside beach club suspended over the Indian Ocean, famous for its grand crystal geometry bar and world DJs.",
    imageUrl: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "att-4",
    name: "Padang Padang Beach",
    distance: "2.3 km",
    duration: "6 mins drive",
    category: "beach",
    description: "Famous cozy white sand beach accessed through a unique hollow rock cave, featured in 'Eat Pray Love'.",
    imageUrl: "https://images.unsplash.com/photo-1537956965359-757318359f71?auto=format&fit=crop&w=600&q=80"
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Alexandra & Mark Thorne",
    rating: 5,
    date: "June 24, 2026",
    stayDate: "May 2026",
    comment: "Words cannot describe the sheer beauty of Villa Aura Celeste. The design is breathtaking, and having our private chef cook ocean-fresh lobster under the stars was an experience we will cherish forever. The staff felt like family and anticipated every single need."
  },
  {
    id: "rev-2",
    author: "Vikram Malhotra",
    rating: 5,
    date: "July 02, 2026",
    stayDate: "June 2026",
    comment: "Absolutely outstanding. We booked the villa for a family reunion and all 5 luxury bedrooms were perfect. The kids spent hours in the massive pool and the home theater, while the adults enjoyed craft cocktails at the private bar. Clean, highly secure, and extremely luxurious."
  },
  {
    id: "rev-3",
    author: "Charlotte Dubois",
    rating: 5,
    date: "May 18, 2026",
    stayDate: "April 2026",
    comment: "This is easily one of the finest villas in Bali. The master suite is a masterpiece of design. We loved watching the sunset from the ocean-facing deck. The smart home integration is slick and easy. Exceptional hospitality. 10/10."
  }
];

export const FLOOR_PLANS: FloorPlan[] = [
  {
    id: "ground",
    name: "Ground Floor",
    description: "The entertainment and social hub of the villa. Houses the grand living salon, infinity pool, poolside bar, gourmet dining room, professional chef kitchen, and two lavish king-bed suites.",
    imageUrl: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=40", // Low resolution placeholder bg
    hotspots: [
      {
        id: "gp-pool",
        name: "Infinity Pool & Deck",
        description: "The centerpiece 25m infinity pool seamlessly blending with the horizon. Surrendered by golden-wood decking and custom lounging beds.",
        size: "2,200 Sq Ft",
        x: 50,
        y: 85,
        imageUrl: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "gp-living",
        name: "Grand Living Salon",
        description: "Double-height glass living room showcasing ultra-plush seating, bespoke artwork, and automated climate control.",
        size: "1,500 Sq Ft",
        x: 45,
        y: 50,
        imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "gp-suite1",
        name: "Garden-Side Suite (Suite 1)",
        description: "Luxury guest suite with king-size bed, customized workspace, walk-in closet, and ensuite marble shower opening to a private bamboo courtyard.",
        size: "650 Sq Ft",
        x: 15,
        y: 40,
        imageUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "gp-kitchen",
        name: "Gourmet Kitchen",
        description: "Professional grade stainless-steel kitchen where your private culinary team curates gourmet menus to order.",
        size: "450 Sq Ft",
        x: 80,
        y: 35,
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: "first",
    name: "First Floor",
    description: "The private retreat deck. Houses the Presidential Master Suite, two secondary luxury suites, the high-end private cinema, spa room, and a wrap-around panoramic ocean viewing lounge.",
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=40",
    hotspots: [
      {
        id: "fp-master",
        name: "Presidential Master Suite",
        description: "Our crown jewel. Elevated king suite with an integrated copper-clad private fireplace, automated panoramic sliders, private outdoor copper hot tub, and sweeping views of the Uluwatu cliffs.",
        size: "1,100 Sq Ft",
        x: 25,
        y: 45,
        imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "fp-cinema",
        name: "Private Acoustic Cinema",
        description: "Soundproofed custom Dolby Atmos theater with laser 4K projection, deep reclining motorized couches, and gourmet candy bar.",
        size: "550 Sq Ft",
        x: 75,
        y: 35,
        imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "fp-suite2",
        name: "Ocean-View Suite (Suite 2)",
        description: "Beautiful elevated suite featuring a private floating deck, integrated luxury vanity, and marble bathroom with soaking tub.",
        size: "700 Sq Ft",
        x: 50,
        y: 30,
        imageUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80"
      }
    ]
  }
];
