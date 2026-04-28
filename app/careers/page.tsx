import WhyJoinSection from "@/components/careers/WhyJoinSection";
import ExperienceSection from "@/components/careers/ExperienceSection";
import BenefitsSection from "@/components/careers/BenefitsSection";
import OpenPositionsSection from "@/components/careers/OpenPositionsSection";
import HiringProcessSection from "@/components/careers/HiringProcessSection";
import CTASection from "@/components/careers/CTASection";
import Navbar from "@/components/shared/Navbar";
import PageHeader from "@/components/shared/PageHeader";
import ContactSection from "@/components/shared/ContactSection";
import Footer from "@/components/shared/Footer";

const CareersPage = () => {
  const openPositions = [
    {
      slug: "ui-ux-designer",
      title: "UI/UX Designer",
      type: "Full-time",
      location: "In-Office / Gurugram",
      desc: "Design intuitive learning experiences that make education engaging and accessible for students.",
    },
    {
      slug: "graphic-designer",
      title: "Graphic Designer",
      type: "Full-time",
      location: "In-Office / Gurugram",
      desc: "Create visually stunning graphics for digital platforms and marketing campaigns.",
    },
    {
      slug: "web-designer",
      title: "Web Designer",
      type: "Full-time",
      location: "In-Office / Gurugram",
      desc: "Design responsive websites that provide seamless user experiences across devices.",
    },
    {
      slug: "visual-designer",
      title: "Visual Designer",
      type: "Full-time",
      location: "In-office / Gurugram",
      desc: "Translate brand strategies into compelling visual identities and marketing materials.",
    },
    {
      slug: "ui-developer",
      title: "UI Developer",
      type: "Full-time",
      location: "In-office / Gurugram",
      desc: "Build user-friendly interfaces with a focus on accessibility and performance.",
    },
    {
      slug: "frontend-developer",
      title: "Frontend Developer",
      type: "Full-time",
      location: "In-office / Gurugram",
      desc: "Build responsive, performance interfaces that bring our learning platform to life.",
    },
  ];
  const hiringSteps = [
    { id: "01", title: "Apply Online", subtitle: "Submit your application" },
    {
      id: "02",
      title: "Quick Screening Call",
      subtitle: "Brief intro conversation",
    },
    {
      id: "03",
      title: "Skill Assessment",
      subtitle: "Show us what you can do",
    },
    { id: "04", title: "Final Discussion", subtitle: "Meet the team" },
  ];

  return (
    <div>
      <Navbar />
      <PageHeader
        title="Careers at SkillSnap"
        subtitle="Join a team that's building the future of learning."
      />

      <WhyJoinSection />
      <ExperienceSection />
      <BenefitsSection />
      <OpenPositionsSection jobs={openPositions} />
      <HiringProcessSection hiringSteps={hiringSteps} />
      <CTASection />

      <ContactSection />
      <Footer />
    </div>
  );
};

export default CareersPage;
