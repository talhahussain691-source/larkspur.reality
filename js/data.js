const PROPERTIES_DATA = [
  // RESIDENTIAL
  {
    id: "prop-1",
    mode: "residential",
    type: "house",
    title: "The Alder Ridge Estate",
    address: "142 Alder Ridge Rd",
    neighborhood: "Laurelhurst, Portland",
    price: 685000,
    priceFormatted: "$685,000",
    beds: 4,
    baths: 3,
    sqft: 2410,
    badge: "New",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop"
    ],
    description: "Craftsman elegance meets modern eco-luxury in the heart of Laurelhurst. Features custom hardwood floors, chef's kitchen with quartz countertops, energy-efficient solar array, and a landscaped backyard oasis.",
    features: ["Solar Panels", "Chef's Kitchen", "Hardwood Floors", "Private Backyard", "EV Charger Ready", "Smart Home Tech"],
    agent: {
      name: "Eleanor Vance",
      role: "Senior Residential Specialist",
      phone: "(503) 555-0192",
      email: "eleanor@larkspurrealty.com",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
    },
    coords: { lat: 45.5231, lng: -122.6265 }
  },
  {
    id: "prop-2",
    mode: "residential",
    type: "condo",
    title: "Pearl Penthouse Suite 6B",
    address: "88 Pearl District Ave #6B",
    neighborhood: "Pearl District, Portland",
    price: 412000,
    priceFormatted: "$412,000",
    beds: 2,
    baths: 2,
    sqft: 1180,
    badge: "Open House",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"
    ],
    description: "Industrial chic condo featuring floor-to-ceiling windows with panoramic city views, exposed concrete pillars, designer lighting, concierge service, and secure garage parking.",
    features: ["Skyline Views", "Concierge Service", "Fitness Center", "Floor-to-Ceiling Windows", "Private Balcony", "Secure Parking"],
    agent: {
      name: "Marcus Sterling",
      role: "Urban Condo Director",
      phone: "(503) 555-0144",
      email: "marcus@larkspurrealty.com",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
    },
    coords: { lat: 45.5285, lng: -122.6812 }
  },
  {
    id: "prop-3",
    mode: "residential",
    type: "townhome",
    title: "Fremont Garden Townhome",
    address: "27 Fremont Court",
    neighborhood: "Sellwood, Portland",
    price: 549900,
    priceFormatted: "$549,900",
    beds: 3,
    baths: 2.5,
    sqft: 1860,
    badge: "Price Drop",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop"
    ],
    description: "Tucked into quiet Sellwood, this tri-level townhome offers attached garage, private garden deck, gas fireplace, and low HOA fees. Minutes from riverwalk parks and local artisan coffee shops.",
    features: ["Private Garden Deck", "Gas Fireplace", "Attached 2-Car Garage", "Pet Friendly", "Low HOA", "Walkable Location"],
    agent: {
      name: "Claire Hayes",
      role: "Neighborhood Specialist",
      phone: "(503) 555-0187",
      email: "claire@larkspurrealty.com",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop"
    },
    coords: { lat: 45.4664, lng: -122.6512 }
  },
  {
    id: "prop-4",
    mode: "residential",
    type: "house",
    title: "Skyline Forest Modernist Villa",
    address: "510 Skyline Blvd",
    neighborhood: "Forest Park, Portland",
    price: 799500,
    priceFormatted: "$799,500",
    beds: 5,
    baths: 3.5,
    sqft: 3120,
    badge: "Verified",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop"
    ],
    description: "Architectural masterpiece bordering Forest Park trails. Sunlit open floorplan, double-height ceilings, wine cellar, heated floors, and expansive outdoor cedar deck.",
    features: ["Wine Cellar", "Forest Trail Access", "Heated Floors", "Double-Height Ceilings", "Cedar Deck", "Guest Suite"],
    agent: {
      name: "Eleanor Vance",
      role: "Senior Residential Specialist",
      phone: "(503) 555-0192",
      email: "eleanor@larkspurrealty.com",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
    },
    coords: { lat: 45.5412, lng: -122.7301 }
  },
  {
    id: "prop-5",
    mode: "residential",
    type: "condo",
    title: "Harborview Waterfront Loft",
    address: "19 Harborview Loft #3",
    neighborhood: "South Waterfront, Portland",
    price: 365000,
    priceFormatted: "$365,000",
    beds: 1,
    baths: 1,
    sqft: 820,
    badge: "New",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"
    ],
    description: "Sleek waterfront studio apartment right on the Willamette River. Modern European cabinetry, stainless appliances, streetcar access, and rooftop terrace access.",
    features: ["River Views", "Streetcar Stop Nearby", "Rooftop Lounge", "Storage Locker", "Bike Hub Access"],
    agent: {
      name: "Marcus Sterling",
      role: "Urban Condo Director",
      phone: "(503) 555-0144",
      email: "marcus@larkspurrealty.com",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
    },
    coords: { lat: 45.4952, lng: -122.6710 }
  },
  {
    id: "prop-6",
    mode: "residential",
    type: "townhome",
    title: "Grover Row Brownstone",
    address: "64 Grover Row",
    neighborhood: "Hawthorne, Portland",
    price: 612000,
    priceFormatted: "$612,000",
    beds: 3,
    baths: 2,
    sqft: 1940,
    badge: "Featured",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop"
    ],
    description: "Classic brick-facade rowhouse with updated contemporary interior. Gourmet gas stove, private patio, master suite with soaking tub, and custom built-in bookshelves.",
    features: ["Brick Facade", "Soaking Tub", "Private Courtyard", "Custom Built-ins", "High Ceilings"],
    agent: {
      name: "Claire Hayes",
      role: "Neighborhood Specialist",
      phone: "(503) 555-0187",
      email: "claire@larkspurrealty.com",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop"
    },
    coords: { lat: 45.5120, lng: -122.6289 }
  },

  // COMMERCIAL
  {
    id: "prop-7",
    mode: "commercial",
    type: "office",
    title: "Apex Innovation Glass Tower - Floor 12",
    address: "400 SW 6th Avenue, Suite 1200",
    neighborhood: "Downtown Financial District",
    price: 1250000,
    priceFormatted: "$1,250,000 / sale",
    leaseRate: "$38 / sqft / yr",
    beds: 0,
    baths: 4,
    sqft: 6500,
    badge: "Prime Office",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
    ],
    description: "Class-A executive office space with panoramic river & mountain views. Turnkey tech setup with fiber internet, glass conference suites, executive boardrooms, and secure underground parking.",
    features: ["Class-A Office", "High-Speed Fiber", "3 Glass Conference Rooms", "Executive Lounge", "24/7 Security", "LEED Certified"],
    agent: {
      name: "Harrison Vance",
      role: "Managing Director Commercial",
      phone: "(503) 555-0900",
      email: "harrison@larkspurrealty.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    coords: { lat: 45.5190, lng: -122.6760 }
  },
  {
    id: "prop-8",
    mode: "commercial",
    type: "retail",
    title: "The Promenade Streetfront Retail",
    address: "1020 NW 23rd Ave",
    neighborhood: "Nob Hill / NW 23rd",
    price: 890000,
    priceFormatted: "$890,000",
    leaseRate: "$42 / sqft / yr",
    beds: 0,
    baths: 2,
    sqft: 2800,
    badge: "High Foot Traffic",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop"
    ],
    description: "Prime streetfront retail location on NW 23rd's boutique shopping strip. Double storefront display glass, grease trap installation available, rear loading access, and high pedestrian traffic count.",
    features: ["Double Glass Frontage", "High Foot Traffic", "Grease Trap Ready", "ADA Compliant", "Rear Storage Room"],
    agent: {
      name: "Harrison Vance",
      role: "Managing Director Commercial",
      phone: "(503) 555-0900",
      email: "harrison@larkspurrealty.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    coords: { lat: 45.5298, lng: -122.6987 }
  },
  {
    id: "prop-9",
    mode: "commercial",
    type: "office",
    title: "Eastside Tech & Creative Studio",
    address: "1100 SE Water Ave",
    neighborhood: "Central Eastside",
    price: 975000,
    priceFormatted: "$975,000",
    leaseRate: "$32 / sqft / yr",
    beds: 0,
    baths: 3,
    sqft: 4200,
    badge: "Creative Hub",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop"
    ],
    description: "Converted heavy timber brick studio with roll-up glass garage doors, acoustic insulation, private courtyard, and flexible zoning for office, media studio, or light production.",
    features: ["Timber & Brick", "Roll-Up Garage Door", "Sound Studio Ready", "EV Charging Yard", "Bike Commuter Storage"],
    agent: {
      name: "Marcus Sterling",
      role: "Urban Commercial Broker",
      phone: "(503) 555-0144",
      email: "marcus@larkspurrealty.com",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
    },
    coords: { lat: 45.5140, lng: -122.6650 }
  }
];

const STATS_DATA = {
  homesSold: 212,
  neighborhoods: 18,
  clientRating: 4.9,
  commercialVolume: "$42M+"
};

const AGENTS_DATA = [
  {
    name: "Eleanor Vance",
    role: "Senior Residential Specialist",
    experience: "12 Years Experience",
    sales: "94 Listings Sold",
    rating: "4.9 ★★★★★",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Harrison Vance",
    role: "Managing Director Commercial",
    experience: "16 Years Experience",
    sales: "$140M Transacted",
    rating: "5.0 ★★★★★",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Marcus Sterling",
    role: "Urban Condos & Lofts Director",
    experience: "8 Years Experience",
    sales: "68 Condos Sold",
    rating: "4.8 ★★★★★",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Claire Hayes",
    role: "Eastside Neighborhood Specialist",
    experience: "9 Years Experience",
    sales: "78 Neighborhood Homes",
    rating: "4.9 ★★★★★",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop"
  }
];
