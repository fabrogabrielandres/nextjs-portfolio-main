"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "E-commerce Application",
    description:
      "Developed a scalable, high-performance e-commerce platform using Next.js 14, leveraging Server Components and Server Side Rendering (SSR) to optimize speed and SEO. I integrated a secure payment gateway and managed real-time inventory updates for a seamless shopping experience and implemented advanced SEO strategies, such as dynamic metatags and optimized paths, to improve search engine visibility.",
    image: "/images/projects/1.png",
    tag: ["All", "React/Next"],
    gitUrl: "https://github.com/fabrogabrielandres/osloshop",
    previewUrl: "https://osloshop-test.vercel.app/",
    download: false,
    showVideoModalIcon: false,
    videoUrl: "primero ",
  },
  {
    id: 2,
    title: "Oslocase: Modern E-Commerce for Custom Phone Cases",
    description: "Oslocase is a full-stack e-commerce platform designed to deliver a seamless experience for customizing and purchasing personalized phone cases. Built with Next.js (App Router), React Query, Tailwind CSS, and shadcn UI, the app prioritizes performance, responsive design, and intuitive usability.",
    image: "/images/projects/oslocase.png",
    tag: ["All", "React/Next"],
    gitUrl: "https://github.com/fabrogabrielandres/oslocase",
    previewUrl: "https://oslocase.vercel.app/",
    download: false,
    showVideoModalIcon: true,
    videoUrl: "/images/projects/oslocase.mp4",
  },
  {
    id: 4,
    title: "Real-Time Chat Application with P2P Architecture",
    description: "Built a scalable real-time chat platform using ElysiaJS (Bun) for the backend and Next.js 14 for the frontend. Implemented WebSocket connections for instant messaging, Redis for managing room metadata and message persistence with TTL (Time-To-Live), and a P2P-like architecture for efficient communication. Features include room creation with nanoid, automatic message expiration, and comprehensive error handling with CORS configuration for production deployment on Vercel. The application demonstrates advanced concepts like real-time event emission, Redis hash operations, and proper API endpoint design with Eden Treaty integration.",
    image: "/images/projects/realtime-chat.png",
    tag: ["All", "React/Next"],
    gitUrl: "https://github.com/fabrogabrielandres/realtime-chat",
    previewUrl: "https://realtimechatp2p.vercel.app",
    download: false,
    showVideoModalIcon: true,
    videoUrl: "/images/projects/realtime-chat.mp4",
  },
];

const companiesData = [
  {
    gitUrl: "https://www.piranirisk.com/en/",
    previewUrl: "https://www.piranirisk.com/en/",
    id: 3,
    title: "Pirani",
    description: "Period 02-2021 02-2023",
    image: "/images/projects/2.png",
    download: true,
  },
];

// Tecnologías destacadas para mostrar en OsloShop
const osloshopTechnologies = [
  { name: "Next.js 14", icon: "⚛️" },
  { name: "NextAuth.js", icon: "🔐" },
  { name: "Prisma", icon: "📦" },
  { name: "PostgreSQL", icon: "🗄️" },
  { name: "PayPal", icon: "🅿️" },
  { name: "Cloudinary", icon: "☁️" },
  { name: "Zustand", icon: "🐻" },
  { name: "Formik", icon: "📝" },
  { name: "Yup", icon: "✅" },
  { name: "Zod", icon: "🛡️" },
  { name: "Swiper", icon: "🖼️" },
  { name: "bcryptjs", icon: "🔒" },
];

// Features principales de OsloShop
const osloshopFeatures = [
  "Server-side rendering with Next.js 14 App Router",
  "Secure authentication with NextAuth.js",
  "Database management with Prisma and PostgreSQL",
  "PayPal payment gateway integration",
  "Cloudinary for image uploads and optimization",
  "State management with Zustand",
  "Form validation with Formik, Yup and Zod",
  "Responsive product carousels with Swiper",
  "Password encryption with bcryptjs",
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div className="text-white flex flex-row justify-center items-center gap-2 py-6">
        <ProjectTag
          onClick={handleTagChange}
          name="All"
          isSelected={tag === "All"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="React/Next"
          isSelected={tag === "React/Next"}
        />
      </div>

      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={project.id}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
            onClick={() => handleProjectClick(project)}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
              showVideoModalIcon={project.showVideoModalIcon}
              videoUrl={project.videoUrl}
            />
          </motion.li>
        ))}
      </ul>

      {/* Sección de detalles técnicos de OsloShop */}
      {selectedProject?.id === 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 p-6 bg-[#181818] rounded-lg border border-[#333]"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Technical Deep Dive: OsloShop E-Commerce
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Tecnologías utilizadas */}
            <div>
              <h4 className="text-xl font-semibold text-[#ADB7BE] mb-3">
                Tech Stack
              </h4>
              <ul className="space-y-2">
                {osloshopTechnologies.map((tech, idx) => (
                  <li key={idx} className="text-[#ADB7BE] flex items-center gap-2">
                    <span>{tech.icon}</span>
                    <span>{tech.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Características principales */}
            <div>
              <h4 className="text-xl font-semibold text-[#ADB7BE] mb-3">
                Key Features
              </h4>
              <ul className="space-y-2">
                {osloshopFeatures.map((feature, idx) => (
                  <li key={idx} className="text-[#ADB7BE] flex items-start gap-2">
                    <span className="text-[#ADB7BE] mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Arquitectura y desafíos técnicos */}
          <div className="mt-6">
            <h4 className="text-xl font-semibold text-[#ADB7BE] mb-3">
              Architecture & Technical Challenges
            </h4>
            <p className="text-[#ADB7BE] leading-relaxed">
              OsloShop is built on Next.js 14 with the App Router, implementing a hybrid rendering strategy that combines static generation for product pages with server-side rendering for dynamic content. The application uses Prisma as an ORM with PostgreSQL for data persistence, with NextAuth.js handling authentication and session management. Key technical challenges solved include implementing secure PayPal payment integration with webhook verification, optimizing image delivery through Cloudinary, managing complex form validations with Formik, Yup and Zod, and maintaining global state efficiently with Zustand. The database schema is designed for scalability with proper indexing and relations, while migration strategies are automated through npm scripts for seamless deployments.
            </p>
          </div>
        </motion.div>
      )}

      {/* Sección de detalles técnicos de Oslocase */}
      {selectedProject?.id === 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 p-6 bg-[#181818] rounded-lg border border-[#333]"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Technical Deep Dive: Oslocase
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-[#ADB7BE] mb-3">
                Tech Stack
              </h4>
              <ul className="space-y-2">
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>⚛️</span>
                  <span>Next.js 15</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>⚛️</span>
                  <span>React 19</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>📦</span>
                  <span>Prisma</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>🗄️</span>
                  <span>PostgreSQL</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>💳</span>
                  <span>Stripe</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>🅿️</span>
                  <span>PayPal</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>🔐</span>
                  <span>Kinde Auth</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>📤</span>
                  <span>UploadThing</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>⚡</span>
                  <span>TanStack Query</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>🌐</span>
                  <span>next-intl</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-[#ADB7BE] mb-3">
                Key Features
              </h4>
              <ul className="space-y-2">
                <li className="text-[#ADB7BE] flex items-start gap-2">
                  <span className="text-[#ADB7BE] mt-1">•</span>
                  <span>Custom case designer with drag-and-drop</span>
                </li>
                <li className="text-[#ADB7BE] flex items-start gap-2">
                  <span className="text-[#ADB7BE] mt-1">•</span>
                  <span>Dual payment gateway integration</span>
                </li>
                <li className="text-[#ADB7BE] flex items-start gap-2">
                  <span className="text-[#ADB7BE] mt-1">•</span>
                  <span>Real-time order updates with webhooks</span>
                </li>
                <li className="text-[#ADB7BE] flex items-start gap-2">
                  <span className="text-[#ADB7BE] mt-1">•</span>
                  <span>Internationalization support</span>
                </li>
                <li className="text-[#ADB7BE] flex items-start gap-2">
                  <span className="text-[#ADB7BE] mt-1">•</span>
                  <span>Secure image uploads</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-xl font-semibold text-[#ADB7BE] mb-3">
              Architecture & Technical Challenges
            </h4>
            <p className="text-[#ADB7BE] leading-relaxed">
              Oslocase implements a modern full-stack architecture with Next.js App Router for server-side rendering and API routes. The application integrates multiple third-party services including Stripe and PayPal for payments, Kinde for authentication, and UploadThing for file uploads. Key technical challenges solved include building a drag-and-drop case designer with precise element positioning, managing complex state for case customization with real-time previews, handling dual payment gateways with consistent webhook processing, optimizing image uploads for custom designs, and implementing full internationalization support while maintaining SEO performance across all routes.
            </p>
          </div>
        </motion.div>
      )}

      {/* Sección de detalles técnicos del Chat Project */}
      {selectedProject?.id === 4 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 p-6 bg-[#181818] rounded-lg border border-[#333]"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Technical Deep Dive: Real-Time Chat
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-[#ADB7BE] mb-3">
                Tech Stack
              </h4>
              <ul className="space-y-2">
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>🚀</span>
                  <span>ElysiaJS (Bun)</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>⚛️</span>
                  <span>Next.js 14</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>📦</span>
                  <span>Redis</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>🔌</span>
                  <span>WebSocket</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>📘</span>
                  <span>TypeScript</span>
                </li>
                <li className="text-[#ADB7BE] flex items-center gap-2">
                  <span>🤝</span>
                  <span>Eden Treaty</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-[#ADB7BE] mb-3">
                Key Features
              </h4>
              <ul className="space-y-2">
                <li className="text-[#ADB7BE] flex items-start gap-2">
                  <span className="text-[#ADB7BE] mt-1">•</span>
                  <span>Real-time messaging with WebSocket</span>
                </li>
                <li className="text-[#ADB7BE] flex items-start gap-2">
                  <span className="text-[#ADB7BE] mt-1">•</span>
                  <span>Room-based architecture with nanoid</span>
                </li>
                <li className="text-[#ADB7BE] flex items-start gap-2">
                  <span className="text-[#ADB7BE] mt-1">•</span>
                  <span>Redis TTL for auto message expiration</span>
                </li>
                <li className="text-[#ADB7BE] flex items-start gap-2">
                  <span className="text-[#ADB7BE] mt-1">•</span>
                  <span>P2P-like communication pattern</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-xl font-semibold text-[#ADB7BE] mb-3">
              Architecture & Technical Challenges
            </h4>
            <p className="text-[#ADB7BE] leading-relaxed">
              The application implements a hybrid architecture combining WebSocket connections for real-time communication with Redis for data persistence. Key technical challenges solved include managing room lifecycles with TTL, handling concurrent connections efficiently, and implementing proper CORS policies for production deployment. The backend uses ElysiaJS with Bun runtime for optimal performance, while the frontend integrates seamlessly using Eden Treaty for type-safe API calls.
            </p>
          </div>
        </motion.div>
      )}

      <h2 className="text-center text-4xl font-bold text-white mt-16 mb-8 md:mb-12">
        Reference
      </h2>
      <ul className="grid md:grid-cols-3 gap-8 md:gap-12">
        {companiesData.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title ?? ""}
            description={project.description ? project.description : [""]}
            imgUrl={project.image ?? ""}
            gitUrl={project.gitUrl ?? ""}
            previewUrl={project.previewUrl}
            download={project.download}
          />
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;