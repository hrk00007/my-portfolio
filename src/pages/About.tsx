import React from "react";
import TopTabs from "../components/TopTabs/TopTabs";
import SectionHeader from "../components/SectionHeader/SectionHeader";
import InterestCard from "../components/InterestCard/InterestCard";
import RecommendationCard from "../components/RecommendationCard/RecommendationCard";
import { FaCode, FaDatabase, FaMobileAlt, FaComments, FaServer, FaCloud, FaCreditCard } from "react-icons/fa";
import styles from "./About.module.css";
import Recommendations from "../components/ Recommendations/Recommendations";
import LogosCarousel from "../components/LogosCarousel/LogosCarousel";

/* Local screenshot you uploaded — use this dev path or move to public/ for production */
const heroPath = "/mnt/data/5058843d-5ec8-4b76-81ad-668f036bca9c.png";


const experiences = [
  { name: "Apple", logo: "/images/logos/apple.png", href: "https://www.apple.com" },
  { name: "PayPal", logo: "/images/logos/paypal.png", href: "https://www.paypal.com" },
  { name: "Cisco", logo: "/images/logos/cisco.png", href: "https://www.cisco.com" },
  { name: "Tata 1mg", logo: "/images/logos/tata1mg.png", href: "https://www.1mg.com" },
];

const offers = [
  { name: "VMware", logo: "/images/logos/vmware.png", href: "https://www.vmware.com" },
  { name: "Zomato", logo: "/images/logos/zomato.png", href: "https://www.zomato.com" },
  { name: "PolicyBazaar", logo: "/images/logos/policybazaar.png", href: "https://www.policybazaar.com" },
];

export default function About() {
  return (
    <div>
      <TopTabs />
      <div className={styles.container}>
        <SectionHeader title="About Me" />
        <div className={styles.bio}>
          <p>
            I'm Hritik Manbattulwar — a Software Engineer who doesn't just build apps, I engineer systems that are meant to survive real-world chaos. From crafting scalable microservices to wiring payment systems that don't crumble under pressure, I live at the intersection of clean code and practical impact. My toolkit spans Node.js, Java, Spring Boot, Angular, AWS, and everything in between — but what actually sets me apart is an obsession with making things work better, faster, and smarter.          </p>
          <p>
            I've shipped production-grade features in domains where mistakes cost money, time, and trust — including automated payment reconciliation that improved accuracy by 30%. I don't romanticise “coding”; I respect the grind of optimization, debugging, and architecture that most people avoid but every great system depends on          </p>
          <p>
            When I'm not architecting backends or refining frontends, you'll probably find me pushing iron at the gym, chasing adrenaline, or deep in the zone building yet another side project because curiosity &gt;
            comfort. I believe in constant iteration — of code, skill, and mindset.

            Growth isn't a buzzword for me. It's the baseline.          </p>
        </div>

        <SectionHeader title="My Interests" />
        <div className={styles.interestsGrid}>
          <InterestCard title="Web Development" icon={<FaCode />}>
            Built responsive, production-ready interfaces using Angular and React, powering real-world dashboards and e-commerce platforms. Focused on performance, usability, and seamless API integration for smooth user experiences.
          </InterestCard>

          <InterestCard title="Backend & Microservices" icon={<FaServer />}>
            Designed and maintained scalable Node.js and Spring Boot microservices, handling complex business logic, payment flows, and system integrations. Prioritised clean architecture, reliability, and maintainability in distributed setups.
          </InterestCard>

          <InterestCard title="Cloud & DevOps" icon={<FaCloud />}>
            Hands-on with AWS (EC2, S3, Lambda, RDS) and Docker for deploying and managing scalable applications. Implemented CI/CD practices and optimised infrastructure for performance and cost efficiency.
          </InterestCard>

          <InterestCard title="System Integration & Payments" icon={<FaCreditCard />}>
            Integrated Stripe and Nuvei payment gateways with automated reconciliation systems, enhancing transaction accuracy and ensuring reliable, secure payment processing across platforms.
          </InterestCard>
        </div>

        <SectionHeader title="Recommendations" />
        <div className={styles.recomRow}>
          <Recommendations />
        </div>

        <div>
          {/* ... your about content above */}
          <LogosCarousel title="Experiences" items={experiences} />
          <div style={{ height: 18 }} />
          <LogosCarousel title="Received Offers From" items={offers} />
        </div>
      </div>
    </div>
  );
}
