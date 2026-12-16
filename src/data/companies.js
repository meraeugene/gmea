export const certificates = Array.from({ length: 9 }, (_, index) => ({
  image: `/certificates/certificate${index + 1}.jpg`,
  alt: `GMEA certificate and technical training photo ${index + 1}`,
  width: [2, 5, 8].includes(index + 1) ? 2048 : 1536,
  height: [2, 5, 8].includes(index + 1) ? 1536 : 2048,
}));

export const electronicsCertificates = [
  {
    image: "/certificates/electronics/mtcna.webp",
    alt: "MikroTik Certified Network Associate certificate awarded to Edward Marlo V. Pacifico",
    width: 640,
    height: 906,
  },
  {
    image: "/certificates/electronics/mtcre.webp",
    alt: "MikroTik Certified Routing Engineer certificate awarded to Edward Marlo V. Pacifico",
    width: 640,
    height: 906,
  },
  {
    image: "/certificates/electronics/mtcume.webp",
    alt: "MikroTik Certified User Management Engineer certificate awarded to Edward Marlo V. Pacifico",
    width: 640,
    height: 906,
  },
];

export const solarProjects = [
  { image: "/projects/solar/client5.jpg", title: "Completed Rooftop Installation", width: 1284, height: 722 },
  { image: "/projects/solar/client1.jpg", title: "Residential Solar Array", width: 941, height: 1672 },
  { image: "/projects/solar/client2.jpg", title: "Residential Project Site", width: 1284, height: 1712 },
  { image: "/projects/solar/client3.jpg", title: "Installation Materials", width: 1284, height: 1712 },
  { image: "/projects/solar/client4.jpg", title: "Solar Panels Ready for Installation", width: 1284, height: 1712 },
  { image: "/projects/solar/client6.jpg", title: "Solar System Handover with Our Client", width: 960, height: 1280 },
];

export const electronicsSolutions = [
  {
    image: "/assets/products/electronics/server-room-network-infrastructure.webp",
    title: "Server Room & Network Infrastructure",
    alt: "GMEA Electronics server room and network infrastructure solutions",
    width: 1122,
    height: 1402,
  },
  {
    image: "/assets/products/electronics/fiber-optic-solutions.webp",
    title: "Fiber Optic Solutions",
    alt: "GMEA Electronics fiber optic termination, backbone, and testing solutions",
    width: 1122,
    height: 1402,
  },
  {
    image: "/assets/products/electronics/structured-cabling-systems.webp",
    title: "Structured Cabling Systems",
    alt: "GMEA Electronics structured cabling system installation and cable management",
    width: 1122,
    height: 1402,
  },
  {
    image: "/assets/products/electronics/wireless-telecom-solutions.webp",
    title: "Wireless & Telecom Solutions",
    alt: "GMEA Electronics wireless coverage and telecom installation solutions",
    width: 1122,
    height: 1402,
  },
  {
    image: "/assets/products/electronics/cable-pathways-management.webp",
    title: "Cable Pathways & Management",
    alt: "GMEA Electronics protected cable pathways and organized cable management",
    width: 1122,
    height: 1402,
  },
];

export const companies = {
  electronics: {
    label: "GMEA Electronics & CCTV",
    navLabel: "GMEA Electronics",
    path: "/electronics",
    logo: "/assets/gmea-electronics-logo-v2.jpg",
    logoWidth: 1254,
    logoHeight: 1254,
    theme: "electronics",
    signature: "Smart technology solutions",
    heading: "Electronics Services in Cagayan de Oro",
    description: "GMEA supplies, installs, and supports CCTV, fire alarm and FDAS, fiber optics, structured cabling, business networks, access control, communications, automation, and related electronic systems.",
    filters: ["All services", "Security", "Connectivity", "Safety & Comms", "Automation", "Infrastructure", "Support"],
    products: [
      { name: "CCTV & Video Analytics", category: "Security", price: "Talk to our team", image: "/assets/products/electronics/cctv-video-analytics.webp", details: ["Analog cameras — 2MP", "IP cameras — Bullet, Dome, and PTZ", "IP camera resolutions — 2MP, 4MP, and 8MP"] },
      { name: "Fire Detection & Alarm System (FDAS)", category: "Safety & Comms", price: "Talk to our team", image: "/assets/products/electronics/fdas.webp", details: ["Conventional FDAS", "Addressable FDAS"] },
      { name: "Access Control & Biometrics", category: "Security", price: "Talk to our team", image: "/assets/products/electronics/access-control-biometrics.webp", details: ["Access control systems", "Biometric access solutions"] },
      { name: "X-Ray Inspection System", category: "Security", price: "Talk to our team", image: "/assets/products/electronics/x-ray-inspection-system.webp", details: ["Advanced screening for security and inspection operations", "Accurate detection", "Operator-friendly controls", "Reliable performance"] },
      { name: "Electric Fence Solutions", category: "Security", price: "Talk to our team", image: "/assets/products/electronics/electric-fence-solutions.webp", details: ["Perimeter protection for homes, farms, and businesses", "Easy installation", "Durable, weather-resistant components", "Safe and secure operation"] },
      { name: "Electric Fence Accessories", category: "Security", price: "Talk to our team", image: "/assets/products/electronics/electric-fence-accessories.webp", details: ["Aluminum-alloy and stainless-steel wire", "Insulators", "Warning signs", "Mounting and grounding hardware"] },
      { name: "Electric Fence Installation", category: "Security", price: "Talk to our team", image: "/assets/products/electronics/electric-fence-installation.webp", details: ["Tailored system design", "Quality energizers and durable components", "Professional installation", "Solutions for homes, farms, and businesses"] },
      { name: "Structured Cabling (Copper & Fiber)", category: "Connectivity", price: "Talk to our team", image: "/assets/products/electronics/structured-cabling.webp", details: ["Copper structured cabling", "Fiber-optic structured cabling"] },
      { name: "Enterprise Wi-Fi & Networking", category: "Connectivity", price: "Talk to our team", image: "/assets/products/electronics/enterprise-wifi-networking.webp", details: ["Enterprise Wi-Fi systems", "LAN network systems"] },
      { name: "PABX/IP Phone Systems", category: "Connectivity", price: "Talk to our team", image: "/assets/products/electronics/pabx-ip-phone.webp", details: ["PABX systems", "IP phone systems"] },
      { name: "Nurse Call System", category: "Safety & Comms", price: "Talk to our team", image: "/assets/products/electronics/nurse-call.webp", details: ["Nurse call communication systems"] },
      { name: "Public Address & Voice Evacuation", category: "Safety & Comms", price: "Talk to our team", image: "/assets/products/electronics/public-address-voice-evacuation.webp", details: ["Public address systems", "Voice evacuation systems"] },
      { name: "Data Center & Server Room Solutions", category: "Infrastructure", price: "Talk to our team", image: "/assets/products/electronics/data-center-server-room.webp", details: ["Data center solutions", "Server room solutions"] },
      { name: "Smart Home & Smart Building Automation", category: "Automation", price: "Talk to our team", image: "/assets/products/electronics/smart-home-building-automation.webp", details: ["Smart home automation", "Smart building automation"] },
      { name: "Parking & Vehicle Access Systems", category: "Security", price: "Talk to our team", image: "/assets/products/electronics/parking-vehicle-access.webp", details: ["Parking access systems", "Vehicle access systems"] },
      { name: "Digital Signage & LED Display Solutions", category: "Safety & Comms", price: "Talk to our team", image: "/assets/products/electronics/digital-signage-led.webp", details: ["Digital signage", "LED display solutions"] },
      { name: "Industrial Automation (PLC/SCADA)", category: "Automation", price: "Talk to our team", image: "/assets/products/electronics/industrial-automation-plc-scada.webp", details: ["PLC automation", "SCADA solutions"] },
      { name: "Preventive Maintenance & AMC", category: "Support", price: "Talk to our team", image: "/assets/products/electronics/preventive-maintenance-amc.webp", details: ["Preventive maintenance", "Annual Maintenance Contracts (AMC)"] },
    ],
  },
  solar: {
    label: "GMEA Sunpower Solutions",
    navLabel: "GMEA Solar",
    path: "/solar",
    logo: "/assets/gmea-sunpower-logo.jpg",
    logoWidth: 1024,
    logoHeight: 1024,
    theme: "solar",
    signature: "Solar solutions",
    heading: "Solar Panel Installation in Cagayan de Oro",
    description: "Explore GMEA Sunpower hybrid solar packages for homes and businesses. Installation and commissioning are included in the listed configurations, subject to site assessment and confirmed project requirements.",
    catalogCta: true,
    filters: ["All packages", "Home solar", "Business", "Large-scale (20kW+)"],
    products: [
      {
        name: "3kW Hybrid Solar System", kw: "3", category: "Home solar", price: "Request a quote", image: "/solar-package/3kw.webp",
        specs: [{ value: "6", label: "Panels" }, { value: "25.6V 100Ah", label: "Battery" }],
        details: ["PV Panels: 6 pcs, 600–720W Bifacial", "Inverter: 6kW Hybrid Inverter", "Battery: 25.6V 100Ah, single cabinet", "Professional installation", "Full system testing", "Premium mounting hardware and wiring"],
      },
      {
        name: "6kW Hybrid Solar System", kw: "6", category: "Home solar", price: "Request a quote", image: "/solar-package/6kw.webp",
        specs: [{ value: "10", label: "Panels" }, { value: "51.2V 314Ah", label: "Battery" }],
        details: ["PV Panels: 10 pcs, 600–720W Bifacial", "Inverter: 6kW Hybrid Inverter", "Battery: 51.2V 314Ah, single cabinet", "Professional installation", "Full system testing", "Premium mounting hardware and wiring"],
      },
      {
        name: "8kW Hybrid Solar System", kw: "8", category: "Home solar", price: "Request a quote", image: "/solar-package/8kw.webp",
        specs: [{ value: "12", label: "Panels" }, { value: "51.2V 314Ah", label: "Battery" }],
        details: ["PV Panels: 12 pcs, 600–720W Bifacial", "Battery: 51.2V 314Ah", "Hybrid inverter unit", "Aluminum mounting materials", "DC & AC wiring and cabling", "Complete installation and commissioning"],
      },
      {
        name: "10kW Hybrid Solar System", kw: "10", category: "Business", price: "Request a quote", image: "/solar-package/10kw.webp",
        specs: [{ value: "15", label: "Panels" }, { value: "2 × 51.2V 314Ah", label: "Battery" }],
        details: ["PV Panels: 15 pcs, 600–720W Bifacial (optimized for 10kW)", "Battery: 2 × 51.2V 314Ah cabinets", "Professional installation and commissioning", "Mounting materials, wiring, and hardware", "Standard product warranty"],
      },
      {
        name: "12kW Hybrid Solar System", kw: "12", category: "Business", price: "Request a quote", image: "/solar-package/12kw.webp",
        specs: [{ value: "18", label: "Panels" }, { value: "2 × 51.2V 314Ah", label: "Battery" }],
        details: ["PV Panels: 18 pcs, 600–720W Bifacial", "Battery: 2 × 51.2V 314Ah LiFePO4 cabinets", "Full system installation and commissioning", "Complete system and product warranty", "Mounting materials and wiring"],
      },
      {
        name: "16kW Hybrid Solar System", kw: "16", category: "Business", price: "Request a quote", image: "/solar-package/16kw.webp",
        specs: [{ value: "27", label: "Panels" }, { value: "4 pcs", label: "Batteries" }],
        details: ["PV Panels: 27 pcs, 600–720W Bifacial", "Battery: 4 batteries", "Installation and commissioning"],
      },
      {
        name: "20kW and Up Solar System", kw: "20+", category: "Large-scale (20kW+)", price: "Request a quote", image: "/solar-package/20kw.webp",
        specs: [{ value: "Custom", label: "Design" }, { value: "High capacity", label: "Battery" }],
        details: ["For residential, commercial, and industrial setups", "Custom system design and installation", "High-capacity battery solutions", "Subject to onsite survey and professional EE inspection"],
      },
    ],
  },
  rental: {
    label: "GMEA Rentals",
    navLabel: "GMEA Rentals",
    path: "/rental",
    logo: "/assets/gmea-rental-logo.jpg",
    logoWidth: 1024,
    logoHeight: 1024,
    theme: "rental",
    signature: "Reliable heavy equipment for every jobsite",
    heading: "Heavy Equipment Rental in Cagayan de Oro",
    description: "Choose a full-size or compact backhoe for excavation and site work, or a six-wheel dump truck for construction hauling. Contact GMEA for a quotation based on the jobsite and project scope.",
    filters: ["All equipment", "Backhoes", "Dump trucks"],
    products: [
      {
        name: "Full-Size Backhoe Rental",
        category: "Backhoes",
        price: "Request a rental quote",
        image: "/assets/products/rental/full-size-backhoe-rental.jpg",
        details: ["Ideal for excavation, trenching, loading, and site preparation", "Front loader bucket and rear digging arm", "Available for construction and earthmoving projects"],
      },
      {
        name: "Compact Backhoe Rental",
        category: "Backhoes",
        price: "Request a rental quote",
        image: "/assets/products/rental/compact-backhoe-rental.jpg",
        details: ["Maneuverable option for tighter jobsites and access roads", "Suitable for utility work, drainage, and light excavation", "Well-maintained and ready for project deployment"],
      },
      {
        name: "6-Wheel Dump Truck Rental",
        category: "Dump trucks",
        price: "Request a hauling quote",
        image: "/assets/products/rental/six-wheel-dump-truck-rental.jpg",
        details: ["For soil, aggregates, debris, and construction material hauling", "Six-wheel configuration for dependable jobsite transport", "Available for coordinated excavation and hauling work"],
      },
    ],
  },
};

export const companyList = Object.values(companies);

// Brand logos: drop files into public/brands/ and set `logo` (e.g. "/brands/solis-logo.png").
// Until a logo is set, the brand name is shown as text.
export const solarBrands = {
  inverters: [
    { name: "Solis", logo: "/brands/solis-logo.png" },
    { name: "Deye", logo: "/brands/deye.png" },
    { name: "Sungrow", logo: "/brands/sungrow.png" },
    { name: "Hopetrek", logo: "/brands/hopetrek.png" },
    { name: "Huawei", logo: "/brands/huawei.png" },
    { name: "GoodWe", logo: "/brands/goodwe.png" },
    { name: "SRNE", logo: "/brands/srne.png" },
  ],
  batteries: [
    { name: "Pylontech", logo: "/brands/pylontech.png" },
    { name: "SRNE", logo: "/brands/srne.png" },
    { name: "Calidad", logo: "/brands/calidad.png" },
    { name: "Dyness", logo: "/brands/dyness.png" },
    { name: "Hopetrek", logo: "/brands/hopetrek.png" },
  ],
  warranty: "5–10 years manufacturer’s warranty for inverters and batteries",
};
