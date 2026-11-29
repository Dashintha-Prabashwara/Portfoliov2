import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import GithubSection from '@/components/GithubSection';
import BlogSection from '@/components/BlogSection';
import ContactSection from '@/components/ContactSection';
import SmoothScroll from '@/components/SmoothScroll';
import connectToDatabase from '@/lib/mongodb';
import {
  getExperiencesDb,
  getProjectsDb,
  getEducationDb,
  getCertificationsDb,
  getSkillsDb,
  getBlogsDb,
  getLeadershipDb,
} from '@/lib/dbData';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  let experiences = [];
  let projects = [];
  let education = [];
  let certifications = [];
  let skills = [];
  let blogs = [];
  let leadership = [];

  try {
    // Warm up database connection upfront to avoid handshake race conditions on initial page load
    await connectToDatabase().catch((err) => {
      console.warn('Initial MongoDB warmup notice in Home:', err?.message || err);
    });

    const [
      fetchedExperiences,
      fetchedProjects,
      fetchedEducation,
      fetchedCertifications,
      fetchedSkills,
      fetchedBlogs,
      fetchedLeadership,
    ] = await Promise.all([
      getExperiencesDb(),
      getProjectsDb(),
      getEducationDb(),
      getCertificationsDb(),
      getSkillsDb(),
      getBlogsDb(),
      getLeadershipDb(),
    ]);

    experiences = fetchedExperiences || [];
    projects = fetchedProjects || [];
    education = fetchedEducation || [];
    certifications = fetchedCertifications || [];
    skills = fetchedSkills || [];
    blogs = fetchedBlogs || [];
    leadership = fetchedLeadership || [];
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Error fetching home page data from CMS / DB:', error);
    }
  }

  return (
    <SmoothScroll>
      <Navigation />
      <main className="relative pt-20 sm:pt-24 overflow-hidden blueprint-grid">
        <HeroSection skills={skills} experiences={experiences} />
        <AboutSection education={education} certifications={certifications} skills={skills} />
        <SkillsSection skillsData={skills} />
        <ProjectsSection projects={projects} />
        <ExperienceSection experiences={experiences} leadership={leadership} />
        <GithubSection />
        <BlogSection blogs={blogs} />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
