import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "lucide-react";
import SectionBadge from "../ui/SectionBadge";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

function Contact() {
  return (
    <section id="contact-section" className="relative py-24 flex flex-col justify-center items-center border-b border-slate-900 overflow-hidden">
      <div className="absolute inset-0 hero-background"></div>
      <div className="absolute inset-0 hero-linear-background bg-size-[72px_72px] opacity-30"></div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-black"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"></div>

      <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
        <SectionBadge>Start your AI journey</SectionBadge>

        <SectionTitle highlight="Agentic AI?" size="large">
          Ready to Explore
        </SectionTitle>

        <div className="flex flex-col mt-8 sm:flex-row justify-center items-center gap-4">
          <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
            Enroll at Holberton School →
          </Button>

          <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp" variant="secondary">
            Need more information?
          </Button>
        </div>
      </div>
      </section>
  );
}

export default Contact;
