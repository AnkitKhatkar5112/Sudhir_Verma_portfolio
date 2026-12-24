import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sudhir Verma — ISOMAX Group & SIP Foundation",
    short_name: "Sudhir Verma",
    description:
      "Executive portfolio of Sudhir Verma — Founder & CEO of ISOMAX Group, Founder of SIP Foundation, Biomedical Engineer & AERB-certified RSO.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/assets/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
