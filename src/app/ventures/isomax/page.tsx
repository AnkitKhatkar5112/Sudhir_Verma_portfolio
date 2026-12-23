import type { Metadata } from "next";
import { IsomaxPageClient } from "@/components/pages/IsomaxPageClient";

export const metadata: Metadata = {
  title: "ISOMAX — Isotope Imaging Pvt. Ltd.",
  description:
    "AERB-authorized (DL-101166), ISO 13485:2016-, CE-, and CDSCO-compliant nuclear medicine ecosystem serving 150+ hospital networks across PICORAD calibration sources (68 models), NEMA testing, Crystal GAGG wireless gamma probes, pre-owned PET/CT & SPECT/CT, turnkey relocations, and safe radioactive source disposal.",
  alternates: {
    canonical: "/ventures/isomax",
  },
  openGraph: {
    title: "ISOMAX — Isotope Imaging Pvt. Ltd. | Sudhir Verma",
    description:
      "End-to-end nuclear medicine ecosystem serving 150+ hospital networks (53 named verified institutions) across India and global markets.",
    url: "/ventures/isomax",
    images: [
      {
        url: "/assets/isomax/hero-medical-imaging.png",
        width: 1024,
        height: 409,
        alt: "ISOMAX Nuclear Medicine & PET/CT Suite",
      },
    ],
  },
};

export default function IsomaxPage() {
  return <IsomaxPageClient />;
}
