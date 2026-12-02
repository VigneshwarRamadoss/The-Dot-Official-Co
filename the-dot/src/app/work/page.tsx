import Image from "next/image";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";


const allProjects = [
  {
    slug: "neel-dentistry",
    client: "Neel Dentistry",
    title: "Neel Dentistry",
    category: "HEALTHCARE",
    tags: ["Healthcare", "Website Development", "UI/UX"],
    image: "/images/work-office.jpg",
    number: "01",
    description: "Neel Dentistry is a dental healthcare practice focused on providing professional dental care and treatment services. Its digital presence should communicate the clinic’s services clearly and help visitors learn more about the practice. The Dot’s work is centred on presenting the clinic through a clear, approachable online experience. The website content and structure are intended to make key information easier to explore and help prospective patients take the next step in contacting the practice.",
  },
  {
    slug: "dharaa-fashions",
    client: "DHARAA Fashions",
    title: "DHARAA Fashions",
    category: "FASHION & RETAIL",
    tags: ["Fashion", "E-commerce", "Website Development"],
    image: "/images/work-interior.jpg",
    number: "02",
    description: "DHARAA Fashions is a fashion brand showcasing clothing and style collections to its customers. The brand’s digital storefront provides a space to present its products and communicate its identity to an online audience. The Dot’s project focuses on enhancing the brand’s digital shopping experience, with an emphasis on organised product presentation and straightforward browsing. The goal is to make it easier for customers to explore the collection and engage with the brand online.",
  },
  {
    slug: "poster-theory",
    client: "Poster Theory",
    title: "Poster Theory",
    category: "POSTERS & ART",
    tags: ["E-commerce", "Posters", "Art Prints", "UI/UX"],
    image: "/images/work-tower.jpg",
    number: "03",
    description: "Poster Theory is an online poster store offering creative prints and Polaroid-style products. It gives customers a way to discover designs and bring visual expression into their personal spaces. The Dot is developing a distinctive e-commerce experience with a minimal, design-led interface. The platform is planned around curated poster collections, clear product choices, and options that allow customers to select suitable sizes and materials.",
  },
  {
    slug: "chandra-productions",
    client: "Chandra Productions",
    title: "Chandra Productions",
    category: "MEDIA & PRODUCTION",
    tags: ["Media", "Website Development", "SEO", "GEO", "AEO"],
    image: "/images/work-office.jpg",
    number: "04",
    description: "Chandra Productions is a creative production company operating in the media and production space. Its website serves as a central platform to introduce the company, communicate its services, and present its work to prospective clients. The Dot’s engagement focuses on strengthening the company’s digital presence through website development and a broader online visibility strategy. This includes search engine optimization (SEO), Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO).",
  },
  {
    slug: "hypx-wholesale",
    client: "HYPX Wholesale",
    title: "HYPX Wholesale",
    category: "WHOLESALE FASHION & E-COMMERCE",
    tags: ["Wholesale", "E-commerce", "Content Creation", "Reels", "T-shirt Photography", "Website Enhancement"],
    image: "/images/work-interior.jpg",
    number: "05",
    description: "HYPX Wholesale is an online wholesale platform for clothing, serving customers looking to purchase apparel in bulk. Its e-commerce presence is designed to make wholesale product discovery and enquiries easier for buyers. The Dot supported the brand with content creation and website enhancement. This included scripting and producing short-form videos, shooting reels, photographing T-shirts, and improving the existing website to strengthen the brand’s online presentation.",
  },
  {
    slug: "vybn",
    client: "VYBN",
    title: "VYBN",
    category: "FASHION & APPAREL",
    tags: ["Fashion", "Apparel", "Content Creation", "Reels", "Product Photography", "Website Enhancement"],
    image: "/images/work-tower.jpg",
    number: "06",
    description: "VYBN is a fashion and apparel brand offering streetwear and lifestyle pieces, including caps, T-shirts, and hoodies. The brand uses visual content to showcase its collections and connect with its audience. The Dot worked on the brand’s content production and digital presentation. Our work included developing reel scripts, shooting and producing short-form videos, carrying out product photography, and enhancing the brand’s existing website.",
  },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F5F5F5] text-[#040404]">
      <Navigation />

      <section className="pt-32 pb-16 px-4 md:px-8 max-w-[1440px] mx-auto w-full">
        {/* Page Header */}
        <div className="max-w-[720px] mb-16 space-y-4">
          <span className="font-sora text-[12px] font-semibold tracking-widest text-[#818084] uppercase">
            Work
          </span>
          <h1 className="font-sora text-[44px] md:text-[64px] font-bold tracking-tight text-[#040404] leading-tight">
            Selected Work <span className="font-editorial italic font-normal text-[#505354]">& Case Studies</span>
          </h1>
          <p className="font-sora text-[16px] md:text-[18px] text-[#505354] leading-relaxed">
            A showcase of digital products, brand identities, and web platforms built for ambitious teams.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {allProjects.map((project) => (
            <div
              key={project.slug}
              className="group relative bg-[#080A0B] rounded-[28px] overflow-hidden border border-[#22252A] shadow-xl flex flex-col justify-between p-6 md:p-8 min-h-[440px] text-white"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                sizes="(max-width: 768px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 pointer-events-none" />

              <div className="relative z-10 flex justify-between items-center">
                <span className="font-sora text-[13px] font-medium text-white/70">
                  {project.number}
                </span>
                <span className="font-sora text-[12px] font-semibold text-white/90 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                  {project.category}
                </span>
              </div>

              <div className="relative z-10 space-y-3">
                <h2 className="font-sora text-[28px] md:text-[34px] font-bold text-white tracking-tight leading-snug">
                  {project.title}
                </h2>
                <p className="font-sora text-[14px] text-white/80 line-clamp-6">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 pt-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="font-sora text-[11px] text-white/60">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      
      <Footer />
    </main>
  );
}
