export const projects = [
  {
    slug: "sunrise-manor",
    name: "Sunrise Manor",
    area: "Apo Wasa",
    post: "p/DhPzea5vhhG",
    description:
      "Compare the five plot sizes advertised for Sunrise Manor in Apo Wasa. Ask Godami about current pricing, documentation and additional fees before arranging a visit.",
  },
  {
    slug: "omnia-prime",
    name: "Omnia Prime",
    area: "Airport Road",
    post: "p/DhPxLOyJUBx",
    description:
      "Omnia Prime is beside Centenary City on Airport Road, Abuja. View the site update or ask Godami about the latest development progress and plot options.",
  },
  {
    slug: "salama-grande",
    name: "Salama Grande",
    area: "Abuja",
    post: "reel/DhPxt3OPTih",
    description:
      "Explore the aerial footage of Salama Grande. Contact Godami for site directions, plot sizes and current prices.",
  },
];
export const plots = [
  [150, 6],
  [250, 10],
  [350, 14],
  [500, 20],
  [1000, 60],
];
export const money = (n: number) => "₦" + (n * 1000000).toLocaleString("en-US");
export const instagram = "https://www.instagram.com/godami_properties/";
export const whatsapp = (text: string) =>
  "https://wa.me/2348148991334?text=" +
  encodeURIComponent("Hello Godami, " + text);
