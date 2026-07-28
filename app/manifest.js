export default function manifest() {
  return {
    name: "GMEA Marketing Corporation",
    short_name: "GMEA",
    description: "Electronics, solar energy, and heavy equipment rental solutions based in Cagayan de Oro and serving Visayas and Mindanao.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#071d35",
    icons: [
      {
        src: "/assets/gmea-logo.jpg",
        sizes: "1536x1024",
        type: "image/jpeg",
      },
    ],
  };
}
