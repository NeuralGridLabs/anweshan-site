import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ChartNoAxesCombined, ClipboardList, FileText, Handshake, MapPin, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import AcademicEnquiryForm from "@/components/AcademicEnquiryForm";
import { pageMetadata } from "@/lib/seo";

const opportunities = [
  { title: "In-country research practicums", text: "Join our Nepal-based team for supervised placements involving research design, field activities, analysis and engagement with public health institutions.", icon: MapPin },
  { title: "Remote research engagements", text: "Contribute to defined assignments from your university or home country, such as evidence reviews, secondary data analysis, policy research and scientific writing.", icon: FileText },
  { title: "Thesis and dissertation collaboration", text: "Explore graduate research around relevant public health questions, subject to academic approval, data availability, permissions and supervision arrangements.", icon: BookOpen },
  { title: "Institutional research partnerships", text: "Work with Anweshan on joint research, student placements, research exchanges, publications and longer-term academic initiatives.", icon: Handshake },
];

const engagementAreas = [
  { title: "Research design and field implementation", text: "Research protocols, literature reviews, study tools, sampling, qualitative enquiry, fieldwork and implementation research." },
  { title: "Health data and advanced analytics", text: "Analysis of primary datasets, DHS, MICS and routine health information, epidemiological analysis, data visualisation and interpretation." },
  { title: "Health systems, policy and implementation", text: "Health systems assessments, municipal health planning, policy reviews, technical guidelines and practical recommendations." },
  { title: "Scientific writing and publications", text: "Evidence synthesis, research and policy briefs, manuscript preparation and dissemination, with mentorship from Anweshan’s research team." },
  { title: "Academic collaboration and research partnerships", text: "Joint research proposals, academic exchanges, institutional research initiatives and engagement with universities and research partners." },
];

const arrangements = [
  ["Eligibility", "Primarily master’s and doctoral students in public health and related disciplines. Other applicants may be considered when their skills fit available work."],
  ["Duration", "Flexible, depending on academic requirements, project timelines and supervision availability."],
  ["Location", "In-person placements in Nepal are encouraged. Remote and hybrid arrangements may be possible for suitable assignments."],
  ["Supervision", "A designated Anweshan contact and agreed reporting arrangements, coordinated with the student’s university where required."],
  ["Financial support", "Stipends may be available for selected placements, depending on project funding. Amounts and eligible expenses are discussed before confirmation."],
  ["Accommodation", "Where feasible, Anweshan can offer guidance on identifying suitable accommodation. Any financial or logistical support must be agreed in advance."],
  ["Ethics and data access", "Access to research participants, field sites and project data depends on relevant permissions, confidentiality requirements and ethics approvals."],
];

export const metadata: Metadata = pageMetadata({
  fallbackTitle: "Academic Partnerships & Practicums | Anweshan",
  fallbackDescription: "Explore graduate research practicums and academic partnerships with Anweshan, a public health research team in Nepal.",
  path: "/academic-partnerships",
});

export default function AcademicPartnershipsPage() {
  return (
    <main className="min-h-screen bg-paper">
      <PageHeader
        tone="primary"
        eyebrow="Academic partnerships · Nepal"
        title="Learn Where Research Meets Reality"
        lead="Public health research extends far beyond the classroom. We welcome graduate students and academic partners from around the world to experience research in practice, contribute to ongoing studies and understand how evidence informs public health decisions in Nepal."
        plain
      />

      <nav aria-label="On this page" className="border-b border-forest/10 bg-ivory">
        <div className="mx-auto flex max-w-[1400px] flex-wrap gap-x-8 gap-y-3 px-6 py-5 text-sm font-semibold text-forest/75">
          <a href="#universities" className="hover:text-forest">For universities</a>
          <a href="#students" className="hover:text-forest">For students</a>
          <a href="#opportunities" className="hover:text-forest">Opportunities</a>
          <a href="#enquiry" className="hover:text-forest">Make an enquiry</a>
        </div>
      </nav>

      <section className="bg-forest py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-5 text-mint">Why Anweshan</p>
            <h2 className="h2-section">Research beyond the classroom.</h2>
            <p className="body-lg mt-6 max-w-3xl text-white/75">Students join researchers working on real public health questions and can see how studies are designed, funded, implemented, analysed and translated into practice. Our work with government institutions, universities and international organisations offers insight into the scientific, operational and policy dimensions of research.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:col-span-4">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5"><Users className="mb-5 text-mint"/><p className="font-semibold">Multidisciplinary research team</p></div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5"><ClipboardList className="mb-5 text-mint"/><p className="font-semibold">National and local research experience</p></div>
            <p className="col-span-2 text-sm leading-relaxed text-white/55">Anweshan has worked in Nepal since 2016. We have left out an unverified project count; figures and institutional claims should be checked before publication.</p>
          </div>
        </div>
      </section>

      <section id="students" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6">
          <Reveal><p className="eyebrow mb-5 text-primary-dark">Areas of engagement</p><h2 className="h2-section max-w-3xl text-forest">Find your place in the research process.</h2><p className="body-lg mt-5 max-w-3xl text-forest/70">Depending on academic interests, skills and ongoing assignments, students may contribute to different stages of research and public health practice.</p></Reveal>
          <div className="mt-12 grid gap-0 md:grid-cols-2 lg:grid-cols-6">
            {engagementAreas.map((area, i) => <Reveal key={area.title} delay={i * 45} className={`bg-ivory p-7 md:p-8 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : i === 4 ? "lg:col-start-4" : ""}`}><span className="mb-7 block text-sm font-bold tabular-nums text-primary-dark">0{i + 1}</span><h3 className="h3-card text-forest">{area.title}</h3><p className="body mt-4 text-forest/70">{area.text}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section id="opportunities" className="scroll-mt-24 bg-sage py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6">
          <Reveal><p className="eyebrow mb-5 text-primary-dark">Types of opportunities</p><h2 className="h2-section max-w-3xl text-forest">Different ways to work and learn with us.</h2><p className="body-lg mt-5 max-w-3xl text-forest/70">Every academic programme has different requirements. We work with universities and students to identify suitable opportunities based on learning objectives, available projects, supervision needs and timing.</p></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {opportunities.map(({ title, text, icon: Icon }, i) => <Reveal key={title} delay={i * 55} className="rounded-3xl bg-paper p-7 md:p-9"><Icon className="mb-8 text-primary-dark" size={24}/><h3 className="h3-card text-forest">{title}</h3><p className="body mt-4 text-forest/70">{text}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5"><Reveal><p className="eyebrow mb-5 text-primary-dark">Illustrative research example · Healthy Municipality Initiative</p><h2 className="h2-section text-forest">From household data to municipal health decisions.</h2><p className="body-lg mt-6 text-forest/70">This example shows how local governments can use evidence to plan and deliver public health services. It is included to illustrate the kinds of research questions that may inform an academic conversation, not as a listing of a currently open placement.</p><p className="body mt-5 text-forest/70">The work described brings together household health profiling, GIS-linked data systems, assessments of health services and local government functions, and municipal action plans. If a suitable assignment is available, student contributions could include research tools, data analysis, policy reviews, municipal health profiles, consultations or research publications, subject to project stage and academic requirements.</p><p className="mt-6 text-sm font-semibold leading-relaxed text-forest">Health systems · Epidemiology · Environmental health · Urban health · Health policy · Data science</p></Reveal></div>
          <div className="lg:col-span-6 lg:col-start-7"><Reveal delay={100} className="h-full rounded-3xl bg-cream p-8 md:p-10"><ChartNoAxesCombined size={30} className="mb-8 text-primary-dark"/><p className="eyebrow mb-4 text-primary-dark">Mentorship and learning</p><h3 className="h3-card text-forest">Learn with researchers, not just from them.</h3><p className="body mt-5 text-forest/75">Students work alongside Anweshan’s multidisciplinary research team, with guidance suited to their assignments. We encourage participation in research discussions, critical interpretation of findings and preparation of outputs that can contribute to academic and public health practice.</p><p className="body mt-4 text-forest/75">Where feasible, we support students in developing a research brief or manuscript, from analysis through writing and submission. Publication depends on the research, permissions, contribution and journal requirements.</p></Reveal></div>
        </div>
      </section>

      <section id="universities" className="scroll-mt-24 bg-ivory py-20 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:grid-cols-12">
          <Reveal className="md:col-span-5"><p className="eyebrow mb-5 text-primary-dark">For universities</p><h2 className="h2-section text-forest">A research partner for your students in Nepal.</h2></Reveal>
          <Reveal delay={100} className="md:col-span-6 md:col-start-7"><p className="body-lg text-forest/75">We welcome conversations with universities seeking practicum sites, field research opportunities or longer-term academic partnerships in Nepal.</p><p className="body mt-5 text-forest/70">We can work with academic coordinators to align placements with programme learning objectives, agree on a defined scope, identify suitable supervision and set realistic deliverables. Our work with government institutions and international academic partners lets students observe both the scientific and operational realities of public health research.</p><div className="mt-8 flex flex-wrap gap-x-8 gap-y-3"><Link href="/clients" className="inline-flex items-center gap-2 font-semibold text-forest underline underline-offset-4">Explore our institutional collaborations <ArrowRight size={16}/></Link><Link href="/publications" className="inline-flex items-center gap-2 font-semibold text-forest underline underline-offset-4">Browse our publications <ArrowRight size={16}/></Link></div></Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6">
          <Reveal><p className="eyebrow mb-5 text-primary-dark">Practical arrangements</p><h2 className="h2-section max-w-3xl text-forest">Plan your placement.</h2><p className="body-lg mt-5 max-w-3xl text-forest/70">Each placement is developed around the student’s academic requirements, Anweshan’s available assignments and practical arrangements agreed before commencement.</p></Reveal>
          <dl className="mt-10 divide-y divide-forest/10 border-y border-forest/10">{arrangements.map(([term, description], i) => <Reveal key={term} delay={i * 35} className="grid gap-2 py-5 md:grid-cols-12 md:gap-8"><dt className="font-bold text-forest md:col-span-3">{term}</dt><dd className="body text-forest/70 md:col-span-8">{description}</dd></Reveal>)}</dl>
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 bg-mist py-20 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5"><Reveal><p className="eyebrow mb-5 text-primary-dark">How to explore an opportunity</p><h2 className="h2-section text-forest">Start with your research interests.</h2><p className="body-lg mt-6 text-forest/70">Placements are considered individually and depend on suitable projects, supervision and available resources. An enquiry does not confirm a placement.</p><p className="body mt-5 text-forest/70">Share your name and email, role, institution and programme, interests or proposed collaboration, preferred arrangement, and likely dates or duration. You may attach a CV or practicum requirements in your email.</p></Reveal></div>
          <div className="lg:col-span-6 lg:col-start-7"><AcademicEnquiryForm /></div>
        </div>
      </section>
    </main>
  );
}
