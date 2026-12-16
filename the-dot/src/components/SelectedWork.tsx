"use client";

import { WorkStack } from "./WorkStack";
import type { WorkProject } from "./WorkCard";

const SAMPLE_PROJECTS: WorkProject[] = [
  {
    slug: "neel-dentistry",
    client: "Neel Dentistry",
    title: "Neel Dentistry",
    tags: ["Healthcare", "Website Development", "UI/UX"],
    image: "/images/work-office.jpg",
    number: "01",
    summary:
      "Neel Dentistry is a dental healthcare practice focused on providing professional dental care and treatment services. Its digital presence should communicate the clinic’s services clearly and help visitors learn more about the practice. The Dot’s work is centred on presenting the clinic through a clear, approachable online experience. The website content and structure are intended to make key information easier to explore and help prospective patients take the next step in contacting the practice.",
  },
  {
    slug: "dharaa-fashions",
    client: "DHARAA Fashions",
    title: "DHARAA Fashions",
    tags: ["Fashion", "E-commerce", "Website Development"],
    image: "/images/work-interior.jpg",
    number: "02",
    summary:
      "DHARAA Fashions is a fashion brand showcasing clothing and style collections to its customers. The brand’s digital storefront provides a space to present its products and communicate its identity to an online audience. The Dot’s project focuses on enhancing the brand’s digital shopping experience, with an emphasis on organised product presentation and straightforward browsing. The goal is to make it easier for customers to explore the collection and engage with the brand online.",
  },
  {
    slug: "poster-theory",
    client: "Poster Theory",
    title: "Poster Theory",
    tags: ["E-commerce", "Posters", "Art Prints", "UI/UX"],
    image: "/images/work-tower.jpg",
    number: "03",
    summary:
      "Poster Theory is an online poster store offering creative prints and Polaroid-style products. It gives customers a way to discover designs and bring visual expression into their personal spaces. The Dot is developing a distinctive e-commerce experience with a minimal, design-led interface. The platform is planned around curated poster collections, clear product choices, and options that allow customers to select suitable sizes and materials.",
  },
  {
    slug: "chandra-productions",
    client: "Chandra Productions",
    title: "Chandra Productions",
    tags: ["Media", "Website Development", "SEO", "GEO", "AEO"],
    image: "/images/work-office.jpg",
    number: "04",
    summary:
      "Chandra Productions is a creative production company operating in the media and production space. Its website serves as a central platform to introduce the company, communicate its services, and present its work to prospective clients. The Dot’s engagement focuses on strengthening the company’s digital presence through website development and a broader online visibility strategy. This includes search engine optimization (SEO), Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO).",
  },
  {
    slug: "hypx-wholesale",
    client: "HYPX Wholesale",
    title: "HYPX Wholesale",
    tags: [
      "Wholesale",
      "E-commerce",
      "Content Creation",
      "Reels",
      "T-shirt Photography",
      "Website Enhancement",
    ],
    image: "/images/work-interior.jpg",
    number: "05",
    summary:
      "HYPX Wholesale is an online wholesale platform for clothing, serving customers looking to purchase apparel in bulk. Its e-commerce presence is designed to make wholesale product discovery and enquiries easier for buyers. The Dot supported the brand with content creation and website enhancement. This included scripting and producing short-form videos, shooting reels, photographing T-shirts, and improving the existing website to strengthen the brand’s online presentation.",
  },
  {
    slug: "vybn",
    client: "VYBN",
    title: "VYBN",
    tags: [
      "Fashion",
      "Apparel",
      "Content Creation",
      "Reels",
      "Product Photography",
      "Website Enhancement",
    ],
    image: "/images/work-tower.jpg",
    number: "06",
    summary:
      "VYBN is a fashion and apparel brand offering streetwear and lifestyle pieces, including caps, T-shirts, and hoodies. The brand uses visual content to showcase its collections and connect with its audience. The Dot worked on the brand’s content production and digital presentation. Our work included developing reel scripts, shooting and producing short-form videos, carrying out product photography, and enhancing the brand’s existing website.",
  },
];

/**
 * Selected Work section rendered as scroll-driven Scroll Cards on desktop
 * and vertical stacked story cards on smaller screens and reduced-motion mode.
 */
export function SelectedWork() {
  return (
    <section id="work" className="relative w-full overflow-x-clip bg-white">
      <WorkStack projects={SAMPLE_PROJECTS} />
    </section>
  );
}
