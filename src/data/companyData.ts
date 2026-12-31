import {
  ProductItem,
  CapabilityItem,
  IndustryItem,
  BusinessDivision,
  NewsItem,
  JobOpening,
  OfficeLocation,
  AnnualReport
} from '../types';

export const COMPANY_INFO = {
  name: "Combine Packages",
  shortName: "Combine Packages",
  legalName: "Combine Packages (Pvt.) Limited",
  tagline: "Innovative Packaging Solutions for Modern Industries",
  foundedYear: "2000+",
  headquarters: "Lahore, Pakistan",
  salesEmail: "info@combinepackages.com",
  corporateEmail: "corporate@combinepackages.com",
  hrEmail: "careers@combinepackages.com",
  phone: "+92 (42) 3500-0000",
  tollFree: "+92 (42) 3500-0001",
  fax: "+92 (42) 3500-0002",
  hours: "Monday - Friday: 08:30 AM - 05:30 PM (PST)"
};

export const CORPORATE_STATS = [
  {
    value: "20+",
    label: "YEARS OF EXPERIENCE",
    subtext: "Delivering industrial packaging expertise"
  },
  {
    value: "50+",
    label: "PACKAGING SOLUTIONS",
    subtext: "Engineered for high barrier & shelf appeal"
  },
  {
    value: "10+",
    label: "INDUSTRIES",
    subtext: "Food, pharma, agriculture & personal care"
  },
  {
    value: "100+",
    label: "CLIENTS",
    subtext: "Trusted manufacturing partnership"
  }
];

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    id: "flexible-packaging",
    name: "Flexible Packaging",
    divisionCode: "01",
    tagline: "High-Barrier Multi-Layer Films, Custom Printed Rolls & Laminates",
    description: "Our flexible packaging division manufactures engineered multi-layer barrier substrates designed to protect freshness, extend shelf life, and provide superior barrier protection against oxygen, moisture, and aroma migration.",
    facilities: "Plant Unit 1",
    annualCapacity: "High-Volume Conversion Lines",
    coreOfferings: [
      "Rotogravure & Flexographic Printed Multi-Layer Laminates",
      "High-Barrier EVOH & Metallized Foil Structures",
      "Cold-Seal & Heat-Seal Formats",
      "Vacuum & Retort Packaging Solutions"
    ],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    link: "products"
  },
  {
    id: "printing-conversion",
    name: "Printing & Conversion",
    divisionCode: "02",
    tagline: "Precision High-Speed Printing, Solvent-Free Lamination & Slitting",
    description: "Equipped with advanced European and Japanese printing presses, our conversion operations ensure ultra-sharp dot reproduction, flawless brand color fidelity, and tight dimensional slitting accuracy.",
    facilities: "Central Conversion Facility",
    annualCapacity: "Multi-Color Continuous Presses",
    coreOfferings: [
      "Precision Multi-Color Rotogravure Printing",
      "Solvent-Less & Solvent-Based Lamination Systems",
      "Micro-Tolerance Slitting and Rewinding",
      "Inline Defect Detection & Optical Color Management"
    ],
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
    link: "capabilities"
  },
  {
    id: "custom-packaging-solutions",
    name: "Custom Packaging Solutions",
    divisionCode: "03",
    tagline: "Tailored Pouch Formats, Sachets & Specialized Barrier Substrates",
    description: "We partner directly with brand owners and contract manufacturers to co-engineer specialized packaging formats, custom pouch geometries, easy-open closures, and sustainable mono-material structures.",
    facilities: "Specialty Pouch & R&D Center",
    annualCapacity: "High-Speed Automated Pouch Making Lines",
    coreOfferings: [
      "Stand-Up Zipper Pouches & Doyen Bottom Formats",
      "Center-Seal & 3-Side Seal Sachets",
      "Spouted Liquid & Paste Packaging Pouches",
      "Recyclable PE-Rich Barrier Formats"
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    link: "products"
  }
];

export const MANUFACTURING_CAPABILITIES: CapabilityItem[] = [
  {
    id: "manufacturing",
    title: "Manufacturing & Co-Extrusion",
    subtitle: "Precision Substrate Engineering",
    category: "Extrusion",
    description: "Advanced film manufacturing lines producing multi-layer PE and barrier films with uniform thickness distribution, high tensile strength, and optimized coefficient of friction for high-speed automated packaging lines.",
    machinery: "Advanced Multi-Layer Blown Film Lines",
    keySpecs: [
      "Controlled film gauge profile across full web width",
      "Engineered sealant layers for rapid low-temperature seal initiation",
      "High puncture and tear resistance for demanding fills"
    ],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    statsLabel: "Manufacturing Quality",
    statsValue: "High Precision"
  },
  {
    id: "printing",
    title: "High-Definition Printing",
    subtitle: "Rotogravure & Flexographic Presses",
    category: "Printing",
    description: "Multi-color high-speed printing presses utilizing automated electronic register controls, ink viscosity regulators, and high-resolution cylinder engraving for vivid graphics and exact brand Pantone matching.",
    machinery: "High-Speed Rotogravure Printing Presses",
    keySpecs: [
      "Up to 8-10 color capability with reverse & surface print",
      "Automated video web inspection with real-time defect alerts",
      "Low-odor, food-grade printing ink chemistries"
    ],
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
    statsLabel: "Print Fidelity",
    statsValue: "HD Graphics"
  },
  {
    id: "lamination",
    title: "Lamination Technologies",
    subtitle: "Solvent-Less & Multi-Substrate Bonding",
    category: "Lamination",
    description: "High-efficiency lamination machines bonding diverse combinations of PET, BOPP, Aluminum Foil, Metallized Films, and Polyethylene to produce impenetrable gas, light, and moisture barrier structures.",
    machinery: "Solvent-Free & Solvent-Based Laminators",
    keySpecs: [
      "Zero solvent retention for sensitive food & aroma protection",
      "High bond strength preventing layer delamination under stress",
      "Thermal resistance for boiling and pasteurization processes"
    ],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    statsLabel: "Bond Integrity",
    statsValue: "100% Reliable"
  },
  {
    id: "slitting",
    title: "Precision Slitting & Rewinding",
    subtitle: "High-Speed Slitting with Web Guiding",
    category: "Conversion",
    description: "Automated slitting rewinders equipped with pneumatic razor and rotary shear knives, tension control algorithms, and edge-guiding cameras ensuring clean edge reels ready for high-speed Form-Fill-Seal (FFS) machines.",
    machinery: "Computerized Dual-Shaft Slitter Rewinders",
    keySpecs: [
      "Consistent roll tension profiles from core to outer rim",
      "Minimal width variance conforming to strict OEM machine limits",
      "Dust extraction and anti-static web neutralization"
    ],
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
    statsLabel: "Slit Tolerance",
    statsValue: "±0.5mm"
  },
  {
    id: "conversion",
    title: "Conversion & Pouch Fabrication",
    subtitle: "Automated Pouch & Sachet Production",
    category: "Conversion",
    description: "Specialized pouch making equipment producing stand-up zipper pouches, 3-side seal flat bags, side-gusseted bags, and shaped spouted pouches with robust hermetic seal integrity.",
    machinery: "High-Speed Multi-Format Pouch Machinery",
    keySpecs: [
      "Reinforced thermal seal bars for leak-proof liquid containment",
      "Tear notches, euro-slots, and press-to-close zipper insertion",
      "Custom laser scoring for clean straight-line directional opening"
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    statsLabel: "Pouch Integrity",
    statsValue: "Hermetic"
  },
  {
    id: "quality-control",
    title: "Quality Control & Laboratory",
    subtitle: "Analytical Testing & Compliance",
    category: "Quality & R&D",
    description: "Comprehensive in-house quality assurance laboratory conducting mechanical, thermal, and barrier property testing across all incoming raw materials, intermediate web passes, and finished converted goods.",
    machinery: "Tensile Testers, Gas Chromatography & Seal Testers",
    keySpecs: [
      "Oxygen & Water Vapor Transmission Rate (OTR / WVTR) analysis",
      "Hot-tack, coefficient of friction, and seal strength validation",
      "Continuous batch traceability and Certificate of Analysis (CoA)"
    ],
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
    statsLabel: "Batch Inspection",
    statsValue: "100% Tested"
  }
];

export const MAJOR_PRODUCT_CATEGORIES = [
  {
    id: "flexible-packaging-category",
    title: "Flexible Packaging",
    description: "Engineered multi-layer laminate webs designed for automated Form-Fill-Seal packaging lines across dry food, confectionery, powders, and industrial goods.",
    applications: ["Confectionery & Biscuits", "Dry Seasoning & Spices", "Snacks & Extruded Foods", "Detergent & Chemical Powders"],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    linkText: "Explore Flexible Packaging"
  },
  {
    id: "laminated-packaging-category",
    title: "Laminated Packaging",
    description: "High-barrier combinations incorporating foil, metallized films, and high-density polymer substrates to provide maximum barrier against light, oxygen, and moisture.",
    applications: ["Milk Powder & Dairy", "Coffee & Tea Leaves", "Pharmaceutical Blister Strips", "Edible Oils & Condiments"],
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1000&q=80",
    linkText: "Explore Laminated Packaging"
  },
  {
    id: "pouches-sachets-category",
    title: "Pouches & Sachets",
    description: "Pre-formed stand-up pouches, zipper barrier bags, side-gusseted bags, and single-serve portion sachets designed for retail shelf presence and user convenience.",
    applications: ["Stand-Up Pouches with Zipper", "Retort Ready Meals", "Personal Care Shampoo Sachets", "Dry Fruit & Nut Packs"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
    linkText: "Explore Pouches & Sachets"
  },
  {
    id: "films-rolls-category",
    title: "Films / Rolls",
    description: "High-speed continuous printed and unprinted flexible rollstock slit to precise tolerances, optimized for high-speed continuous packaging machinery.",
    applications: ["Vertical FFS Packaging", "Horizontal Flow-Wrapping", "Overwrap & Bundle Wrapping", "Direct Thermal Sealing"],
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80",
    linkText: "Explore Films & Rolls"
  }
];

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: "standup-barrier-pouches",
    title: "High-Barrier Stand-Up & Doyen Pouches",
    category: "Pouches & Sachets",
    subCategory: "Stand-Up Bags",
    description: "Engineered with three-layer or four-layer barrier laminates and optional reclosable zipper closures, providing upright retail shelf presence and extended moisture/oxygen protection.",
    technicalSpecs: {
      substrate: "PET / AL / PE or PET / MET-PET / PE",
      barrierProperties: "OTR < 0.5 cc/m²/day, WVTR < 0.5 g/m²/day",
      thicknessRange: "80 – 160 Microns",
      printingTechnology: "Rotogravure (Up to 10 Colors)",
      applications: ["Snack Foods", "Powdered Milk", "Specialty Coffee", "Dry Fruits & Nuts"],
      certifications: ["[CLIENT TO PROVIDE CERTIFICATIONS]"]
    },
    features: [
      "Custom press-to-close airtight zipper profile",
      "Laser-scored tear notches for effortless straight tear opening",
      "High seal strength preventing bottom gusset rupture"
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
    featured: true
  },
  {
    id: "printed-laminated-rollstock",
    title: "Multi-Layer Printed Rollstock & Laminates",
    category: "Flexible Packaging",
    subCategory: "Rollstock",
    description: "Continuous flexible packaging web manufactured for high-speed horizontal and vertical Form-Fill-Seal (FFS) lines, combining high barrier properties with flawless runnability.",
    technicalSpecs: {
      substrate: "BOPP / MET-BOPP / PE, BOPP / CPP, PET / PE",
      barrierProperties: "High moisture and aroma barrier",
      thicknessRange: "30 – 120 Microns",
      printingTechnology: "Rotogravure & HD Flexo",
      applications: ["Biscuits & Bakery", "Potato Chips & Extruded Snacks", "Confectionery", "Culinary Spices"],
      certifications: ["[CLIENT TO PROVIDE CERTIFICATIONS]"]
    },
    features: [
      "Optimized coefficient of friction (COF) for ultra-high-speed packing",
      "Broad heat seal temperature window for efficient sealing cycles",
      "Low odor and minimal solvent retention"
    ],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    featured: true
  },
  {
    id: "vacuum-retort-pouches",
    title: "Retort & Vacuum Packaging Pouches",
    category: "Laminated Packaging",
    subCategory: "Specialty Barrier",
    description: "Specialized heat-resistant laminates capable of withstanding thermal sterilization autoclaves (121°C) for ready-to-eat ambient shelf-stable meal packaging without refrigeration.",
    technicalSpecs: {
      substrate: "PET / AL / BOPA (Nylon) / R-CPP",
      barrierProperties: "Zero oxygen, light, and water vapor transmission",
      thicknessRange: "100 – 140 Microns",
      printingTechnology: "High-Temperature Resistant Rotogravure",
      applications: ["Ready-to-Eat Curries & Rice", "Halal Meat & Poultry", "Soups & Sauces"],
      certifications: ["[CLIENT TO PROVIDE CERTIFICATIONS]"]
    },
    features: [
      "Withstands high pressure steam retort sterilization",
      "Puncture-resistant cast polypropylene (R-CPP) inner seal layer",
      "Long shelf life without chemical preservatives"
    ],
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1000&q=80",
    featured: true
  },
  {
    id: "portion-sachets-film",
    title: "Single-Serve Portion Sachets & Strips",
    category: "Films / Rolls",
    subCategory: "Single-Serve",
    description: "Engineered high-barrier laminates for multi-track packaging machines producing unit-dose sachets for powders, liquids, creams, and pharmaceutical formulations.",
    technicalSpecs: {
      substrate: "Paper / PE / Foil / PE, PET / Foil / PE",
      barrierProperties: "Total light and moisture seal",
      thicknessRange: "45 – 90 Microns",
      printingTechnology: "High-Resolution Multi-Color",
      applications: ["Pharmaceutical Powders", "Shampoo & Lotion Samples", "Beverage Powders"],
      certifications: ["[CLIENT TO PROVIDE CERTIFICATIONS]"]
    },
    features: [
      "Clean directional tear capability",
      "Excellent seal-through-contamination properties for liquid fill",
      "High yield per kilogram of material"
    ],
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80",
    featured: false
  }
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    id: "food-beverage",
    name: "Food & Beverage",
    tagline: "Preserving Flavor, Freshness & Extended Ambient Shelf Life",
    description: "High-barrier multi-layer laminates, retort pouches, and confectionery rollstock designed to lock in flavor, aroma, and crispness while preventing oil oxidation and moisture absorption.",
    keyRequirements: [
      "High oxygen and moisture vapor barrier",
      "Low odor migration ensuring pure taste profile",
      "High-speed line sealing efficiency"
    ],
    solutionsProvided: [
      "Barrier snack packaging rollstock",
      "Vacuum pouches for dairy and meats",
      "Stand-up beverage and sauce pouches"
    ],
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pharmaceutical",
    name: "Pharmaceutical & Healthcare",
    tagline: "Rigorous Hygiene, Integrity & Contamination Protection",
    description: "Cleanroom manufactured primary barrier foils, blister laminates, and dry powder sachets engineered under strict environmental controls to protect active pharmaceutical ingredients (APIs).",
    keyRequirements: [
      "Impenetrable light and moisture barrier",
      "Stringent chemical compatibility and zero migration",
      "Total batch traceability"
    ],
    solutionsProvided: [
      "Alu-Alu blister foil laminates",
      "Pharma strip packaging films",
      "Unit-dose medical sachet structures"
    ],
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "personal-care",
    name: "Personal Care & Cosmetics",
    tagline: "Aesthetic Sophistication & Barrier Protection",
    description: "High-impact cosmetic barrier laminates, flexible tubes, and multi-serve shampoo and cream pouches combining premium print decoration with aggressive fragrance and oil resistance.",
    keyRequirements: [
      "Resistance to surfactant and chemical swelling",
      "Flawless surface print gloss and tactile finishes",
      "Flexible leak-proof pouch seals"
    ],
    solutionsProvided: [
      "High-gloss shampoo & lotion sachets",
      "Spouted liquid refill barrier pouches",
      "Cosmetic wet wipe overwrap films"
    ],
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "agriculture",
    name: "Agriculture & Seeds",
    tagline: "Tough Barrier Protection Against Tropical Moisture & Light",
    description: "Heavy-gauge puncture-resistant multi-layer barrier bags engineered for hybrid crop seeds, agrochemical powders, bio-fertilizers, and pesticide formulations.",
    keyRequirements: [
      "Heavy-duty puncture and drop impact resistance",
      "UV light and environmental hermetic barrier",
      "Anti-counterfeit security features"
    ],
    solutionsProvided: [
      "High-barrier hybrid seed foil pouches",
      "Chemical-resistant agrochemical laminates",
      "Specialty fertilizer packaging bags"
    ],
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "consumer-goods",
    name: "Consumer Goods & Household",
    tagline: "Durability, Convenience & High Shelf Impact",
    description: "Tough laminate structures designed for laundry detergents, surface cleaning powders, pet care foods, and home hygiene goods demanding robust chemical resistance.",
    keyRequirements: [
      "Aggressive surfactant and alkaline barrier",
      "Ergonomic handle and pour spout compatibility",
      "Structural strength during transport and handling"
    ],
    solutionsProvided: [
      "Detergent powder barrier pouches",
      "Liquid refilling pouches with fitments",
      "Pet nutrition stand-up bags"
    ],
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "industrial",
    name: "Industrial & Chemical",
    tagline: "Engineered Strength for Demanding Technical Applications",
    description: "Heavy-duty technical films, protective barrier liners, and specialty multi-ply conversion substrates engineered for industrial polymers, resins, and moisture-sensitive chemicals.",
    keyRequirements: [
      "High tensile and elongation performance",
      "Resistance to static buildup and oxidation",
      "Custom bulk format compatibility"
    ],
    solutionsProvided: [
      "Heavy-duty polymer resin barrier liners",
      "Corrosion-inhibiting packaging films",
      "Industrial specialty barrier laminates"
    ],
    image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80"
  }
];

export const QUALITY_PRINCIPLES = [
  {
    title: "Rigorous Raw Material Qualification",
    description: "All incoming polymers, masterbatches, aluminum foils, and solvent-free adhesives undergo laboratory screening for purity, tensile strength, and food-contact compliance."
  },
  {
    title: "In-Process Optical Inspection",
    description: "High-speed digital camera systems continuously scan printing and lamination webs for color register drift, pinholes, or surface anomalies in real time."
  },
  {
    title: "Barrier & Permeation Testing",
    description: "Advanced gas chromatography, oxygen permeability, and water vapor transmission rate (WVTR) apparatus ensure barrier parameters strictly meet customer specifications."
  },
  {
    title: "100% Traceability & Batch Records",
    description: "Every production roll is serialized with complete genealogy from raw resin masterbatch lot to final customer delivery."
  }
];

export const SUSTAINABILITY_PILLARS = [
  {
    pillar: "PEOPLE",
    title: "Empowering Our Workforce & Communities",
    description: "We prioritize occupational health and safety across all manufacturing floors, foster continuous technical skill training, and uphold strict ethical employment standards.",
    points: [
      "Zero-harm safety protocols and ongoing ergonomics training",
      "Technical apprenticeship and skill development programs",
      "Equal opportunity and inclusive industrial workplace culture"
    ]
  },
  {
    pillar: "PLANET",
    title: "Resource Efficiency & Environmental Stewardship",
    description: "From energy-efficient production drives to solvent recovery and waste reduction initiatives, we continually minimize our operational footprint.",
    points: [
      "Transition toward recyclable mono-material barrier structures",
      "Closed-loop manufacturing scrap recycling and reprocessing",
      "Energy conservation programs across conversion and printing lines"
    ]
  },
  {
    pillar: "PROGRESS",
    title: "Sustainable Innovation & Circular Packaging",
    description: "Our R&D team collaborates with resin suppliers and brand owners to formulate lightweight, thinner gauge, high-barrier packaging that reduces overall plastic consumption.",
    points: [
      "Down-gauging films without compromising physical barrier integrity",
      "Developing ready-to-recycle PE-rich flexible packaging webs",
      "Continuous optimization of production yield and material efficiency"
    ]
  }
];

export const PEOPLE_VALUES = [
  {
    title: "Skilled Technical Workforce",
    description: "Our experienced packaging engineers, machine operators, and quality technologists drive precision execution across every shift."
  },
  {
    title: "Continuous Learning & Growth",
    description: "We invest in structured technical training, safety education, and leadership development across all manufacturing disciplines."
  },
  {
    title: "Collaborative Culture",
    description: "A culture anchored in mutual respect, operational excellence, integrity, and shared dedication to customer satisfaction."
  }
];

export const NEWS_STORIES: NewsItem[] = [
  {
    id: "news-1",
    title: "Combine Packages Expands High-Barrier Conversion Capabilities to Support Evolving FMCG Demands",
    category: "Corporate",
    date: "August 2026",
    summary: "New state-of-the-art multi-layer conversion equipment commissioned to boost throughput and provide enhanced barrier performance for food and pharmaceutical clients.",
    content: "Combine Packages has completed the commissioning of advanced high-speed conversion and pouch fabrication machinery. The expansion enhances production capacity while delivering tighter gauge control and superior barrier integrity.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    readTime: "3 min read"
  },
  {
    id: "news-2",
    title: "Advancing Recyclable Mono-Material Flexible Packaging Solutions",
    category: "Sustainability",
    date: "July 2026",
    summary: "Our R&D technical team formulates PE-rich mono-material barrier structures that facilitate recycling while maintaining essential barrier protection.",
    content: "In line with global circular economy goals, Combine Packages continues to test and validate recyclable barrier film structures designed to replace complex multi-material laminates without sacrificing shelf-life performance.",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80",
    readTime: "2 min read"
  },
  {
    id: "news-3",
    title: "Comprehensive Quality Management & Laboratory Upgrades",
    category: "Innovation",
    date: "May 2026",
    summary: "Installation of next-generation optical inspection systems and automated seal integrity testing apparatus at central quality laboratories.",
    content: "To uphold stringent standards across every batch, Combine Packages has integrated high-accuracy digital inspection systems for continuous monitoring of web tension, register alignment, and seal parameters.",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
    readTime: "2 min read"
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "job-1",
    title: "Packaging Technologist / Quality Engineer",
    department: "Quality Assurance & R&D",
    location: "Lahore, Pakistan",
    type: "Full-time",
    experience: "3-5 Years in Flexible Packaging",
    education: "B.Sc. / B.E. in Polymer Engineering, Chemical Engineering, or Packaging Sciences",
    deadline: "Open",
    responsibilities: [
      "Conduct analytical barrier and mechanical property testing on flexible films",
      "Validate seal parameters and barrier integrity on production samples",
      "Collaborate with production teams to resolve quality deviations"
    ]
  },
  {
    id: "job-2",
    title: "Printing & Conversion Shift Supervisor",
    department: "Manufacturing Operations",
    location: "Lahore, Pakistan",
    type: "Full-time",
    experience: "4-6 Years in Rotogravure / Flexographic Operations",
    education: "Diploma of Associate Engineering (DAE) / B.Tech in Mechanical or Printing Technology",
    deadline: "Open",
    responsibilities: [
      "Supervise daily printing press setup, color matching, and job changeovers",
      "Maintain strict adherence to shop-floor safety and standard operating procedures",
      "Monitor waste minimization and machine speed optimization"
    ]
  }
];

export const CORPORATE_OFFICES: OfficeLocation[] = [
  {
    city: "Head Office & Main Manufacturing Facility",
    type: "Head Office & Main Plant",
    address: "Industrial Estate, Lahore, Punjab, Pakistan",
    phone: "+92 (42) 3500-0000 / 3500-0001",
    email: "info@combinepackages.com",
    hours: "Monday - Friday: 08:30 AM - 05:30 PM (PST)",
    coordinates: { lat: 31.5204, lng: 74.3587 },
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217759.55940026217!2d74.19430485!3d31.48310365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc20ffd8575e4e50!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
  }
];

export const ANNUAL_REPORTS_ARCHIVE: AnnualReport[] = [
  {
    year: "2025-2026",
    title: "Corporate Profile & Capability Overview",
    category: "Corporate Governance",
    fileSize: "4.2 MB",
    publishDate: "January 2026"
  },
  {
    year: "2024-2025",
    title: "Sustainable Packaging & Technical Initiatives",
    category: "Sustainability Report",
    fileSize: "3.8 MB",
    publishDate: "August 2025"
  },
  {
    year: "2023-2024",
    title: "Flexible Packaging Solutions & Conversion Portfolio",
    category: "Annual Report",
    fileSize: "5.1 MB",
    publishDate: "September 2024"
  }
];
