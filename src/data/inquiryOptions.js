export const inquiryCategories = {
  electronics: {
    label: "Electronics",
    description: "Security, safety, networking, and automation solutions for homes and businesses.",
    services: [
      { id: "cctv-security", label: "CCTV & Security" },
      { id: "fire-alarm-fdas", label: "Fire Alarm / FDAS" },
      { id: "fiber-networking", label: "Fiber & Networking" },
      { id: "access-control-automation", label: "Access Control / Automation" },
      { id: "other-electronics", label: "Other Electronics" },
    ],
  },
  solar: {
    label: "Solar",
    description: "Hybrid solar packages and consultations for residential and commercial projects.",
    services: [
      { id: "home-solar", label: "Home Solar" },
      { id: "business-solar", label: "Business Solar" },
      { id: "hybrid-solar-package", label: "Hybrid Solar Package" },
      { id: "solar-consultation", label: "Solar Consultation" },
    ],
  },
  rentals: {
    label: "Rentals",
    description: "Heavy equipment rental for excavation, site preparation, and hauling projects.",
    services: [
      { id: "full-size-backhoe", label: "Full-Size Backhoe" },
      { id: "compact-backhoe", label: "Compact Backhoe" },
      { id: "six-wheel-dump-truck", label: "6-Wheel Dump Truck" },
      { id: "other-rental", label: "Other Rental" },
    ],
  },
};

export const inquiryCategoryIds = Object.keys(inquiryCategories);

export function getInquirySelection(categoryId, serviceId) {
  const category = inquiryCategories[categoryId];
  const service = category?.services.find((item) => item.id === serviceId);

  return category && service ? { category, service } : null;
}

export function normalizePhilippineMobile(value) {
  const compact = String(value ?? "").trim().replace(/[\s()-]/g, "");
  let normalized = compact;

  if (/^09\d{9}$/.test(compact)) normalized = `+63${compact.slice(1)}`;
  if (/^639\d{9}$/.test(compact)) normalized = `+${compact}`;

  return /^\+639\d{9}$/.test(normalized) ? normalized : null;
}
