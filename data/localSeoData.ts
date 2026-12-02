export interface SeoFaq {
  question: string;
  answer: string;
}

export interface LandingPageConfig {
  id: string;
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  keywords: string[];
  hero: {
    subtitle: string;
    image: string;
  };
  whyChooseUs: {
    title: string;
    description: string;
    points: { title: string; desc: string }[];
  };
  benefits: {
    title: string;
    description: string;
    items: { title: string; desc: string }[];
  };
  process: {
    title: string;
    description: string;
    steps: { step: number; title: string; desc: string }[];
  };
  popularDesigns: {
    title: string;
    description: string;
    items: { title: string; desc: string; image: string }[];
  };
  faqs: SeoFaq[];
}

export const areasWeServe = [
  { name: "Ahmedabad", desc: "On-site furniture and interior services across the city." },
  { name: "Nikol", desc: "Premium apartment renovation & modern custom woodwork." },
  { name: "Chandkheda", desc: "Suburban modern modular kitchens and solid wood beds." },
  { name: "Bopal", desc: "Turnkey luxury residential design and complete home styling." },
  { name: "South Bopal", desc: "Contemporary interior layouts, modular closets, and L-shape sofas." },
  { name: "Gota", desc: "Our base in Ahmedabad and part of our on-site service area." },
  { name: "Satellite", desc: "Bespoke veneer styling, luxury TV background consoles, and glass wardrobes." },
  { name: "Thaltej", desc: "Boil water resistant plywood modular kitchens & premium recliners." },
  { name: "Science City", desc: "Duplex penthouse interior execution & modular multi-tier pantries." },
  { name: "Vastral", desc: "Space-optimized sliding wardrobes and budget-friendly wood modifications." },
  { name: "Zundal", desc: "On-site carpentry, furniture consultations, and installation." },
  { name: "Naroda", desc: "Teak wood mandirs, sofa sets, and complete bedroom layout setups." },
  { name: "Ranip", desc: "Compact home transformations, false ceilings, and painting services." }
];

export const landingPagesData: Record<string, LandingPageConfig> = {
  "interior-designer-ahmedabad": {
    id: "interior-designer-ahmedabad",
    slug: "interior-designer-ahmedabad",
    title: "Best Interior Designer in Ahmedabad | Turnkey Home Decor",
    metaDescription: "On-site interior design, carpentry, and customized furniture in Ahmedabad and Gandhinagar. Request a consultation to discuss your layout and materials.",
    h1: "Turnkey Interior Design Solutions in Ahmedabad",
    keywords: ["Interior Designer Ahmedabad", "Residential Interior Ahmedabad", "Panchal Interior Design", "Ahmedabad home decor", "Interior decorator Bopal"],
    hero: {
      subtitle: "Transform your house into a premium living space with personalized layouts, customized furniture, and on-site installation.",
      image: "/images/hero.png"
    },
    whyChooseUs: {
      title: "Why Choose Panchal Interior as Your Designer?",
      description: "We are not just designers who draw blueprints; we are master craftsmen who execute the carpentry, ceiling, and painting directly. This ensures what you see in the 3D renders is exactly what is delivered at your home.",
      points: [
        { title: "On-site Carpentry", desc: "We plan wardrobe, kitchen, and panel work around the measurements and conditions at your property." },
        { title: "End-to-End Site Execution", desc: "From false ceiling and wall painting to electrical wiring and modular hardware installation, we handle everything." },
        { title: "Transparent Pricing", desc: "No percentage commissions or hidden markups. We provide itemized quotes based on exact dimensions." }
      ]
    },
    benefits: {
      title: "Benefits of Hiring a Turnkey Interior Designer",
      description: "Turnkey execution takes the stress off your shoulders and delivers a cohesive, beautiful interior style.",
      items: [
        { title: "Single Point of Contact", desc: "You do not have to coordinate with separate carpenters, painters, and electricians. Our site supervisor manages everything." },
        { title: "Optimized Room Spacings", desc: "We design furniture dimensions to fit your floor plan, preventing dust traps and maximizing walking clearance." },
        { title: "Warranty Assured", desc: "Get a 5-year solid wood replacement warranty against structural termites and wood-borers." }
      ]
    },
    process: {
      title: "Our Step-by-Step Interior Design Process",
      description: "From a blank layout to a completely finished luxury home, we keep our clients updated at every milestone.",
      steps: [
        { step: 1, title: "Site Consultation", desc: "We visit your property in Ahmedabad to take measurements and understand your budget requirements." },
        { step: 2, title: "2D Layout & Space Planning", desc: "We present initial layout proposals showing optimal placement of beds, sofas, and kitchen platforms." },
        { step: 3, title: "Dynamic 3D Renderings", desc: "We create photorealistic 3D drawings of your rooms so you can visualize color palettes, veneers, and lighting." },
        { step: 4, title: "On-site Furniture Work", desc: "Our carpenters prepare and fit cabinetry and panels to the approved layout." },
        { step: 5, title: "On-Site Assembly & Handover", desc: "Professional installation followed by clean-up, styling check, and formal handover of keys." }
      ]
    },
    popularDesigns: {
      title: "Popular Interior Design Layouts",
      description: "Explore layouts crafted for modern apartments, penthouses, and villas in Ahmedabad.",
      items: [
        { title: "Modern Minimalist Living Room", desc: "Neutral stone tones, floating TV console, fluted wooden cladding, and warm LED strip spotlights.", image: "/images/living_room_tv_wardrobe.png" },
        { title: "Scandinavian Functional Bedroom", desc: "Built-in hydraulic storage bed, sliding mirror wardrobe, and natural wood veneer accents.", image: "/images/wardrobe_walkin.png" },
        { title: "Luxury Matte Modular Kitchen", desc: "Soft-closing tandem baskets, seamless quartz platform, and high-gloss acrylic shutters.", image: "/images/modular_kitchen.png" }
      ]
    },
    faqs: [
      { question: "How much does interior design service cost in Ahmedabad?", answer: "Turnkey interior designs for a 3BHK flat in Ahmedabad range from ₹6 Lakhs to ₹12 Lakhs depending on veneer selections, hardware quality, and cabinetry coverage. You can request a site visit to discuss measurements and a detailed quotation." },
      { question: "Do you charge separate design fees?", answer: "When you select our turnkey design and execution package, our 3D drawing and space planning fees are fully integrated into the production cost." },
      { question: "Can you manage electrical, plumbing, and painting?", answer: "Yes, we handle complete wall chasing, Polycab copper wiring, modular Legrand switchboards, gypsum ceiling plastering, and Asian Paints Royale velvet finishes." },
      { question: "How long does a full home interior project take?", answer: "Typically, a complete turnkey 3BHK interior project is executed in 45-60 business days from layout approval." },
      { question: "Do you provide site visits in Bopal, Satellite, and Nikol?", answer: "Yes. We offer free furniture site visits in Ahmedabad, including Gota, Nikol, and Naroda, as well as Gandhinagar and nearby areas such as Zundal." }
    ]
  },
  "custom-furniture-ahmedabad": {
    id: "custom-furniture-ahmedabad",
    slug: "custom-furniture-ahmedabad",
    title: "Customized Wood Furniture & On-site Carpentry in Ahmedabad",
    metaDescription: "Discuss customized beds, wardrobes, TV units, and other furniture with an on-site carpentry team serving Ahmedabad and Gandhinagar.",
    h1: "Customized Furniture and On-site Carpentry in Ahmedabad",
    keywords: ["Custom Furniture Ahmedabad", "Carpentry Services Gota", "Teak Wood Bed Ahmedabad", "Bespoke carpentry Gujarat", "Custom furniture quotations"],
    hero: {
      subtitle: "Plan solid wood beds, wardrobes, and TV units around your space, materials, and preferred finish.",
      image: "/images/wooden_bed.png"
    },
    whyChooseUs: {
      title: "Why Choose Our Custom Wood Furniture?",
      description: "Unlike online furniture stores selling compressed particle boards, we frames CP teak wood, seasoned sal wood, and BWR plywood. Our furniture is built to survive moisture, high humidity, and years of heavy daily usage.",
      points: [
        { title: "Premium CP Teak Wood", desc: "We source seasoned wood logs known for beautiful grains and oil resistance against termites." },
        { title: "German Edge-Banding Machines", desc: "Shutters are machine edgebanded with hot-melt glue to eliminate peeling edges." },
        { title: "Transparent Quotations", desc: "Your quotation reflects the agreed materials, dimensions, and scope of work." }
      ]
    },
    benefits: {
      title: "Benefits of Custom Plywood & Teak Furniture",
      description: "Customization gives you freedom of size, material grades, and visual finishes.",
      items: [
        { title: "Fits Your Space Perfectly", desc: "No awkward gaps or blocked walkways. We customize furniture width and height to fit your rooms." },
        { title: "Your Choice of Finish", desc: "Select custom high-gloss laminates, natural charcoal veneers, PU paints, or melamine polishes." },
        { title: "Structural Termite Warranty", desc: "Ask about the termite protection and warranty terms for your selected materials." }
      ]
    },
    process: {
      title: "Our Customized Furniture Process",
      description: "We review material samples and finishes with you during the consultation.",
      steps: [
        { step: 1, title: "Exact Measurement", desc: "We measure your room coordinates to ensure cabinets fit with millimeter accuracy." },
        { step: 2, title: "CAD Drawing & Design", desc: "Our designers draft internal drawer layout plans and get your final confirmation." },
        { step: 3, title: "Timber Selection", desc: "We select CP teak wood logs or Greenply BWR plywood boards for structural framing." },
        { step: 4, title: "On-site Carpentry", desc: "Our carpenters build and fit furniture around the approved site measurements." },
        { step: 5, title: "PU Polish & Site Setup", desc: "We finish and fit the furniture according to the selected materials and site requirements." }
      ]
    },
    popularDesigns: {
      title: "Popular Custom Furniture Pieces",
      description: "Browse our custom furniture models, built locally using premium woods.",
      items: [
        { title: "Solid Teak Wood Bed", desc: "Hand-framed CP teak headboard with heavy-duty hydraulic gas lift pistons for internal storage.", image: "/images/wooden_bed.png" },
        { title: "Sliding Acrylic Wardrobe", desc: "High-capacity closet with heavy metal profiles, sliding tracks, and LED drawer sensor bars.", image: "/images/wardrobe_walkin.png" },
        { title: "Bespoke Sofa Wooden Frame", desc: "seasoned neem wood structure webbed with high-tensile zigzag springs and premium foam.", image: "/images/sofa_carpenter_1.png" }
      ]
    },
    faqs: [
      { question: "Why choose custom furniture over ready-made online brands?", answer: "Online furniture is usually made of engineered particle board that degrades when exposed to moisture. Custom furniture uses high-density BWR marine plywood and solid teak wood, lasting up to 25 years with high structural durability." },
      { question: "Which grade of plywood and wood logs do you use?", answer: "We use CP Teak Wood, Neem Wood, and premium waterproof BWP/BWR marine grade plywood (Century/Greenply) with Hettich or Hafele hardware." },
      { question: "Can we select custom laminates or PU finishes?", answer: "Yes, you can choose from high-gloss laminates, acrylic panels, charcoal cladding, matte PU paint, or natural melamine polished veneer finishes." },
      { question: "What is your warranty policy against termites?", answer: "Every custom plywood structure and solid wood frame we build carries a 5-year replacement warranty against structural borer termites." },
      { question: "Do you offer on-site furniture installation?", answer: "Yes. We discuss delivery and on-site installation when preparing your quotation." }
    ]
  },
  "modular-kitchen-ahmedabad": {
    id: "modular-kitchen-ahmedabad",
    slug: "modular-kitchen-ahmedabad",
    title: "Modular Kitchen Design & Installation in Ahmedabad",
    metaDescription: "Plan your modular kitchen with on-site measurements, cabinet and hardware selection, and installation in Ahmedabad and Gandhinagar.",
    h1: "Waterproof Modular Kitchens in Ahmedabad",
    keywords: ["Modular Kitchen Ahmedabad", "Acrylic Kitchen Cabinets", "Waterproof kitchen cabinets Gota", "U-shape kitchen designs Satellite", "Hettich soft-close hardware"],
    hero: {
      subtitle: "Cook in a beautifully organized, water-resistant modular kitchen customized to fit your specific cooking habits and utility storage.",
      image: "/images/modular_kitchen.png"
    },
    whyChooseUs: {
      title: "Modular Kitchen Planning in Ahmedabad",
      description: "Indian cooking involves heavy spice usage, heat, and moisture. We build kitchen carcasses exclusively using Boil Water Proof (BWP) Marine Grade Plywood and fit them with anti-rust SS 304 baskets to prevent rust and warping.",
      points: [
        { title: "BWP Grade Marine Plywood", desc: "Core cabinets are 100% waterproof and termite-proof, ensuring they don't swell up." },
        { title: "Anti-Rust SS 304 Baskets", desc: "All wire pull-outs and carousel corners are manufactured using high-grade stainless steel." },
        { title: "Ergonomic Work Triangle", desc: "Layout is optimized to reduce walking steps between the Sink, Hob, and Refrigerator." }
      ]
    },
    benefits: {
      title: "Benefits of Our Customized Modular Kitchen",
      description: "Choose a design tailored for space efficiency, soft-closing operation, and easy cleaning.",
      items: [
        { title: "Moisture & Heat Resistance", desc: "Our BWP cabinet carcasses survive hot boiling water leakage without structural damage." },
        { title: "Smart Corner Optimization", desc: "Hafele Magic Corner and dynamic carousel trays maximize storage spaces." },
        { title: "Sealed Cabinet Edges", desc: "Discuss edge finishes and cabinet materials during your consultation." }
      ]
    },
    process: {
      title: "Our Kitchen Execution Timeline",
      description: "We plan fitting and assembly around your kitchen layout and site conditions.",
      steps: [
        { step: 1, title: "Site Measurement", desc: "We take precise measurements of window layout, gas pipes, chimney outlets, and plumbing points." },
        { step: 2, title: "3D Drawing & Layout Plan", desc: "We plan L-Shape, U-Shape, or Parallel layouts and present photorealistic 3D rendering designs." },
        { step: 3, title: "Finishes & Hardware Selection", desc: "Select acrylic, PU paint, or high-gloss laminates and premium soft-closing drawer guides." },
        { step: 4, title: "Cabinet Preparation", desc: "Cabinets are prepared and fitted to the approved site measurements." },
        { step: 5, title: "Quartz Fitting & Assembly", desc: "Modular boxes are mounted, SS baskets adjusted, and quartz countertop fitted within 4 to 7 days." }
      ]
    },
    popularDesigns: {
      title: "Popular Kitchen Layout Styles",
      description: "Explore layout styles optimized for luxury homes in Ahmedabad.",
      items: [
        { title: "German Gloss Acrylic Kitchen", desc: "L-shape layout with high-gloss mirror-finish acrylic panels, tall pull-out pantry, and quartz platform.", image: "/images/modular_kitchen.png" },
        { title: "High-Gloss U-Shape Kitchen", desc: "Spacious layout with integrated profile handles, built-in hob cutouts, and soft-closing Hafele tandem drawers.", image: "/images/kitchen_ushape.png" },
        { title: "Parallel Smart Kitchen", desc: "Two parallel countertops separating dry and wet zones, optimized for narrow floor plans.", image: "/images/kitchen_parallel.png" }
      ]
    },
    faqs: [
      { question: "How much does modular kitchen cost in Ahmedabad?", answer: "A premium waterproof modular kitchen setup starts from ₹1.5 Lakhs for straight layouts and can scale to ₹3.5 Lakhs for U-shape/Parallel layouts with premium acrylic finishes and soft-close hardware." },
      { question: "How do you protect kitchen cabinets from water leakage?", answer: "We construct our kitchen cabinets carcass using Boiling Water Proof (BWP) Marine Grade Plywood and finish them with high-grade hot-melt machine edgebanding." },
      { question: "Which layout is best for typical Ahmedabad apartments?", answer: "L-shape and Parallel kitchen layouts are highly popular because they maximize corner spaces and allow dual-sided counter platforms for food prep." },
      { question: "Do you assist in quartz countertop stone fitting?", answer: "Yes! We handle the measurements, cutting, and seamless profile pasting of premium granite or quartz countertops." },
      { question: "What modular baskets and chimneys do you provide?", answer: "We install tandem boxes, pull-out pantries, detergent pull-outs, and built-in chimneys, hobs, and sinks from Hettich, Hafele, and Faber." }
    ]
  },
  "custom-sofa-ahmedabad": {
    id: "custom-sofa-ahmedabad",
    slug: "custom-sofa-ahmedabad",
    title: "Customized Sofas in Ahmedabad | Design & Material Selection",
    metaDescription: "Discuss customized sofas, L-shaped sectionals, and upholstery options for your space in Ahmedabad and Gandhinagar.",
    h1: "Customized Sofas in Ahmedabad",
    keywords: ["Custom Sofa Ahmedabad", "Customized L-shaped sofas Gota", "Luxury sofa set Thaltej", "Sleepwell foam sofa Ahmedabad", "Bespoke fabric sofa Satellite"],
    hero: {
      subtitle: "Breathe luxury into your lounge. Get ergonomic L-shaped sectional sofas custom-tailored with high-density Sleepwell foam and velvet upholstery.",
      image: "/images/l_shape_sofa.png"
    },
    whyChooseUs: {
      title: "Sofa Design & Upholstery Options",
      description: "A great sofa is built from the inside out. We frame all our custom sofas using seasoned solid neem wood logs, high-tensile steel zigzag spring suspension, and multi-density Sleepwell HR foam, preventing seat sagging for up to 10 years.",
      points: [
        { title: "Seasoned Solid Wood Frame", desc: "Frames are built with termite-treated neem or pine wood for robust core durability." },
        { title: "40-Density HR Sleepwell Foam", desc: "Provides high posture support, bounce-back resilience, and soft seat comfort." },
        { title: "Italian & Stain-Resistant Fabrics", desc: "Select velvet, leatherette, suede, or breathable cotton linen upholstery." }
      ]
    },
    benefits: {
      title: "Benefits of Our Customized Sofa Sets",
      description: "Enjoy a luxury seating setup configured for your family size and style preferences.",
      items: [
        { title: "No Sagging for 10 Years", desc: "Our spring suspensions and heavy webbing belts retain shape without losing bounce." },
        { title: "Reversible Lounger Configuration", desc: "Customize L-shape lounger orientation to fit your room corner." },
        { title: "Custom Cushion Firmness", desc: "Select soft, medium-firm, or firm orthopedic seating foam layout." }
      ]
    },
    process: {
      title: "Our Sofa Customization Steps",
      description: "We help you choose a sofa layout, frame, foam, and upholstery suited to your space.",
      steps: [
        { step: 1, title: "Style & Size Consultation", desc: "Select a base style (Chesterfield, Tufted, Sectional) and define length." },
        { step: 2, title: "Timber Frame Joinery", desc: "Seasoned wood logs are joined with heavy screws and corner brackets." },
        { step: 3, title: "Suspension Installation", desc: "Zigzag high-tensile springs and heavy-duty webbing belts are fixed to the frame." },
        { step: 4, title: "Upholstery & Foam Layering", desc: "40-density Sleepwell foam is carved and wrapped in your selected fabric." },
        { step: 5, title: "Quality Check & Delivery", desc: "Stitching patterns, cushions bounce, and frame joints are checked before packaging." }
      ]
    },
    popularDesigns: {
      title: "Popular Custom Sofa Models",
      description: "Explore sofa designs and frame details to discuss during your consultation.",
      items: [
        { title: "Scandinavian Sectional", desc: "Sleek L-shaped corner sofa styled with light wood legs, clean lines, and soft linen blend upholstery.", image: "/images/l_shape_sofa.png" },
        { title: "Royal Velvet Chesterfield", desc: "Classic Chesterfield design with deep button tufting, rolled arms, and CP teak wood turned legs.", image: "/images/sofa_set.png" },
        { title: "Sofa Frame Construction", desc: "Neem wood sofa frame showing spring and webbing details.", image: "/images/sofa_frame_construction.png" }
      ]
    },
    faqs: [
      { question: "Can I customize the sofa foam density and fabric?", answer: "Yes! You can choose from 32, 40, or 50-density Sleepwell HR foam, and select fabrics like Italian velvet, suede, or premium leatherette from our catalogs." },
      { question: "What is the difference between custom and ready-made sofas?", answer: "Readymade online sofas often use light packaging wood and low-density foam that sags within 2 years. Our custom sofas use seasoned solid wood frames and heavy spring suspensions, carrying a 5-year borer warranty." },
      { question: "Do you provide sofa-cum-bed and L-shape configurations?", answer: "Yes, we custom fabricate L-shape sectionals, 3+2 sets, luxury recliners, and heavy metal frame pull-out sofa-cum-beds." },
      { question: "How long does custom sofa work take?", answer: "It takes 10-15 business days from fabric and layout approval to complete the furniture work and arrange delivery." },
      { question: "Do you send sample catalogs to Thaltej or Chandkheda?", answer: "Yes, our supervisor visits your site in Ahmedabad with fabric shade-cards and design catalogs for selection." }
    ]
  },
  "wardrobe-design-ahmedabad": {
    id: "wardrobe-design-ahmedabad",
    slug: "wardrobe-design-ahmedabad",
    title: "Sliding Wardrobe & Closet Designers in Ahmedabad | Bespoke Layouts",
    metaDescription: "Customized sliding wardrobes, glass profile closets, and walk-in wardrobes with site measurements and installation in Ahmedabad and Gandhinagar.",
    h1: "Bespoke Wardrobe & Closet Designers in Ahmedabad",
    keywords: ["Wardrobe Design Ahmedabad", "Sliding Wardrobe Gota", "Glass Profile Wardrobes Satellite", "Walk-in closet designs Bopal", "Customized plywood wardrobes"],
    hero: {
      subtitle: "Store your clothes in style. Get bespoke floor-to-ceiling wardrobes featuring heavy-duty sliding tracks and custom internal layouts.",
      image: "/images/wardrobe.png"
    },
    whyChooseUs: {
      title: "Customized Wardrobes in Ahmedabad",
      description: "Standard wardrobes often warp or sag due to structural weight. We frame our wardrobes using heavy-duty BWR plywood and fit sliding shutters with aluminum profiles and anti-jump tracks to ensure smooth sliding door operation.",
      points: [
        { title: "Anti-Jump Sliding Tracks", desc: "Shutters glide smoothly without jumping off the tracks." },
        { title: "Automatic LED Sensor Rods", desc: "Hanging rods light up automatically when shutters are slid open." },
        { title: "Modular Drawer Lockers", desc: "Internal lockers equipped with secondary key slots for security." }
      ]
    },
    benefits: {
      title: "Benefits of Our Customized Wardrobes",
      description: "Enjoy storage configurations tailored to your room height, wardrobe capacity, and accessories.",
      items: [
        { title: "Floor-to-Ceiling Storage", desc: "Maximize overhead storage space for suitcases and winter blankets." },
        { title: "Custom Internal Layouts", desc: "Choose your own count of hanging rods, drawer systems, and drawer dividers." },
        { title: "Anti-Warp Shutters", desc: "Metal profiles prevent high plywood doors from bending or bowing." }
      ]
    },
    process: {
      title: "Our Wardrobe Construction Process",
      description: "We plan wardrobe assembly and fitting around the approved layout and site conditions.",
      steps: [
        { step: 1, title: "Wall Measurement", desc: "We take measurements of wall height, depth clearances, and switchboard locations." },
        { step: 2, title: "Internal Layout Plan", desc: "We design drawer partitions, hanging space, and drawers, tailored for your wardrobe storage needs." },
        { step: 3, title: "Materials Selection", desc: "Select external finishes like high-gloss laminates, acrylic panels, or tinted profile glass." },
        { step: 4, title: "Panel Preparation", desc: "Panels and fittings are prepared to the approved wardrobe dimensions." },
        { step: 5, title: "On-Site Assembly", desc: "Modular sections are bolted together and sliding doors aligned on-site within 3-5 days." }
      ]
    },
    popularDesigns: {
      title: "Popular Wardrobe Design Configurations",
      description: "Explore sliding and glass closets crafted for modern homes in Ahmedabad.",
      items: [
        { title: "Tinted Profile Glass Wardrobe", desc: "Tinted profile glass doors with metal frame, sensor LED hangers, and drawer storage chest.", image: "/images/wardrobe_walkin.png" },
        { title: "acrylic Sliding Wardrobe", desc: "Modern sliding wardrobe styled with high-gloss acrylic laminates and integrated mirror profile panel.", image: "/images/wardrobe_sliding.png" },
        { title: "Scandinavian Built-in Wardrobe", desc: "Minimalist wardrobe fitted flush into wall alcoves with push-to-open cabinet handles.", image: "/images/wardrobe.png" }
      ]
    },
    faqs: [
      { question: "Do you provide customized sliding profile glass wardrobes?", answer: "Yes! We specialize in champagne-gold and black aluminum profile glass wardrobes with automatic interior LED strip lights." },
      { question: "How much depth is required for a sliding wardrobe?", answer: "A sliding wardrobe requires a minimum depth of 24 inches to ensure hanger garments do not rub against the sliding doors." },
      { question: "What sliding hardware brands do you use?", answer: "We install heavy-duty sliding tracks and soft-close mechanisms from Hettich, Hafele, and Ebco." },
      { question: "Can we customize the internal layout and drawers?", answer: "Absolutely. You can customize the count of hanging rods, locker drawers, pull-out trousers racks, and tie organizers." },
      { question: "What is your wardrobe pricing structure?", answer: "Pricing depends on materials and dimensions. It is calculated on a per-square-foot basis of the front wardrobe elevation area. Free quotes are shared after site measurement." }
    ]
  },
  "tv-unit-design-ahmedabad": {
    id: "tv-unit-design-ahmedabad",
    slug: "tv-unit-design-ahmedabad",
    title: "Modern TV Unit & Wall Panel Designers in Ahmedabad | Custom Consoles",
    metaDescription: "Get customized TV units and wall paneling in Ahmedabad. Floating consoles, marble sheet backgrounds, fluted wooden louvers, and warm LED setups designed to fit your TV size.",
    h1: "Modern TV Unit & Wall Panel Designers in Ahmedabad",
    keywords: ["TV Unit Design Ahmedabad", "Floating TV Console Gota", "Fluted Wall Paneling Satellite", "Marble TV background Thaltej", "Customized TV unit quotations"],
    hero: {
      subtitle: "Enhance your entertainment experience with elegant wall-mounted TV backdrops featuring hidden wires and warm LED accent lighting.",
      image: "/images/tv_unit.png"
    },
    whyChooseUs: {
      title: "Ahmedabad's Premium Entertainment Center Designers",
      description: "A great TV console should hide cables, store media accessories, and complement your living room layout. We design floating wood consoles and wall paneling with pre-wired conduit channels to ensure clean cable routing.",
      points: [
        { title: "Integrated Cable Organizers", desc: "Concealed channels hide all HDMI, network, and power cables." },
        { title: "Veneer & Charcoal Cladding", desc: "Select from fluted wood louvers, Italian marble sheets, or veneers." },
        { title: "Soft-Close Hydraulic Drawers", desc: "Drawers glide open silently with high-quality drawer slides." }
      ]
    },
    benefits: {
      title: "Benefits of Our Custom TV Consoles",
      description: "Enjoy a modern entertainment hub configured for your television size and sound systems.",
      items: [
        { title: "Saves Living Room Space", desc: "Floating console cabinets leave floor space clear, making cleaning easy." },
        { title: "Warm LED Accent Lighting", desc: "Cove lighting panels reduce eye strain during nighttime movie watching." },
        { title: "Custom Soundbar Placements", desc: "Cabinet slots are custom sized to accommodate your exact audio system dimensions." }
      ]
    },
    process: {
      title: "Our TV Unit Design Steps",
      description: "We align measurements, back panels, and floating drawers to match your wall dimension.",
      steps: [
        { step: 1, title: "Wall Space Analysis", desc: "We measure wall dimensions, television dimensions, and electrical point locations." },
        { step: 2, title: "3D Visualizer Render", desc: "We prepare 3D models showing colors, laminates, fluted panel patterns, and LED placement." },
        { step: 3, title: "Material Procurement", desc: "We source HDMR wood boards, selected veneers, and LED driver boxes." },
        { step: 4, title: "On-site Carpentry", desc: "Our carpenters prepare and fit drawers, frames, and wall panels to the site dimensions." },
        { step: 5, title: "On-Site Installation", desc: "Backboards are wall-mounted, cable conduits routed, and console fitted within 2-3 days." }
      ]
    },
    popularDesigns: {
      title: "Popular TV Unit Designs",
      description: "Take a tour of TV units designed for premium homes in Ahmedabad.",
      items: [
        { title: "Floating Oak & Marble Console", desc: "Modern wall-mounted TV background with white marble back paneling, floating oak drawers, and LED strip lighting.", image: "/images/tv_unit.png" },
        { title: "Minimalist Lounge TV Hub", desc: "Low-height wooden credenza finished in matte PU melamine coat with fluted charcoal background panel.", image: "/images/living_room_tv_wardrobe.png" },
        { title: "Luxury Duplex Veneer Panel", desc: "Double-height veneer wall paneling integrated with track spotlights and floating lacquer console cabinet.", image: "/images/hero.png" }
      ]
    },
    faqs: [
      { question: "How long does a standard TV unit installation take?", answer: "Installation time depends on the layout, materials, and site. We discuss the schedule before work begins." },
      { question: "Do you design pre-wired cable channels?", answer: "Yes, we route internal PVC conduits behind the wall paneling to hide all television power cords and HDMI cables." },
      { question: "Which back panel materials are popular in Ahmedabad?", answer: "Natural wood veneers, fluted louvers, high-definition marble sheets, charcoal cladding panels, and acoustic panels are highly popular." },
      { question: "Can the TV console accommodate home theaters and soundbars?", answer: "Absolutely. We customize drawer storage cabinet heights and media shelf slots to fit your audio amplifiers and soundbars." },
      { question: "Do you provide warranty on LED strip lights?", answer: "We install branded warm LED strip lights and high-capacity drivers (Philips/Osram) which carry 1 to 2 years replacement warranty." }
    ]
  },
  "home-interior-ahmedabad": {
    id: "home-interior-ahmedabad",
    slug: "home-interior-ahmedabad",
    title: "Turnkey Home Interior Solutions in Ahmedabad | 3D Designs",
    metaDescription: "Complete home interiors and on-site carpentry for apartments and houses in Ahmedabad and Gandhinagar. Discuss the scope and get a transparent quotation.",
    h1: "Turnkey Home Interior Solutions in Ahmedabad",
    keywords: ["Home Interior Ahmedabad", "Apartment Renovation Bopal", "3BHK Flat Interior Satellite", "Turnkey residential solutions Gota", "Plywood furniture package"],
    hero: {
      subtitle: "Breathe luxury styling into your residential villas or 3BHK apartments. We execute design, paint, electrical, and custom cabinetry under one roof.",
      image: "/images/hero.png"
    },
    whyChooseUs: {
      title: "Ahmedabad's Premium Home Renovators",
      description: "Home renovation often suffers from delays and rising budgets. We manage all site execution—including false ceiling, paint, plumbing, tiling, and carpentry—with a single project manager to ensure timely delivery.",
      points: [
        { title: "No Hidden Project Cost", desc: "We provide itemized budget cost lists before commencing site work." },
        { title: "3D Photorealistic Design", desc: "Visualize colors, veneers, and furniture coordinates before production." },
        { title: "Transparent Quotations", desc: "Review the materials and scope of work in your quotation before approving the project." }
      ]
    },
    benefits: {
      title: "Benefits of Full Home Turnkey Interior Services",
      description: "Delegate design coordination and get a professionally styled home within the agreed timeline.",
      items: [
        { title: "Zero Stress", desc: "We manage all coordination between carpenters, ceiling specialists, painters, and modular kitchen technicians." },
        { title: "Optimized Room Spacings", desc: "We customize furniture dimensions to fit your floor plan layout." },
        { title: "5-Year Replacement Warranty", desc: "All structural woodwork, beds, wardrobes, and cabinets carry our replacement warranty." }
      ]
    },
    process: {
      title: "Our Home Renovation Journey",
      description: "We follow a systematic workflow from measurement to final key handover.",
      steps: [
        { step: 1, title: "Site Visit", desc: "We visit your property to measure dimensions and discuss layout concepts." },
        { step: 2, title: "Design Proposal & 3D Render", desc: "We present layout options and prepare detailed 3D color illustrations." },
        { step: 3, title: "Material Procurement", desc: "We help you select CP teak wood, veneers, laminates, fabrics, and hardware." },
        { step: 4, title: "On-site Furniture Work", desc: "Our carpenters carry out furniture work and fitting to the approved dimensions." },
        { step: 5, title: "Assembly & Handover", desc: "Mess-free on-site assembly, painting, false ceiling, cleanup, and final handover." }
      ]
    },
    popularDesigns: {
      title: "Completed Flat Renovation Projects",
      description: "Explore projects completed for happy families across Ahmedabad.",
      items: [
        { title: "Skyline Premium Villa", desc: "Villa interior featuring double-height veneer ceilings, custom walk-in closets, and modular kitchen.", image: "/images/living_room_tv_wardrobe.png" },
        { title: "Gota Luxury Penthouse", desc: "Duplex penthouse interior styling incorporating veneer panelings and teakwood entry doors.", image: "/images/interior_3bhk.png" },
        { title: "Cozy 2BHK Renovation", desc: "Space-optimized apartment renovation featuring modular kitchen, TV consoles, and hydraulic beds.", image: "/images/interior_1bhk.png" }
      ]
    },
    faqs: [
      { question: "How do I arrange a site visit?", answer: "Share your location and project requirements. We’ll confirm availability and discuss the next steps before booking a visit." },
      { question: "What is your process for full apartment renovation?", answer: "We measure your property, discuss layouts and materials, then coordinate carpentry, painting, electrical work, and installation on site." },
      { question: "Are electrical, false ceiling, and carpentry managed by a single supervisor?", answer: "Yes, we deploy a dedicated project supervisor to coordinate all specialized craftsmen, ensuring zero gaps." },
      { question: "Do you offer packages for 2BHK and 3BHK flat interiors?", answer: "Yes, we offer customized material packages (laminates, veneers, PU coatings) based on exact carpet area measurements and your budget." },
      { question: "How do you ensure project handover deadlines are met?", answer: "We agree on the scope, material selections, and installation milestones before work starts and discuss schedule changes as they arise." }
    ]
  }
};
