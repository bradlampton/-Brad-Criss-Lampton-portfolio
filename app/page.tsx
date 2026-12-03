import { Briefcase, Download, Github, Linkedin } from "lucide-react";
import Nav from "@/components/Nav";
import Explorer from "@/components/Explorer";
import ContactForm from "@/components/ContactForm";
import { profile, timeline } from "@/data/profile";

const btn = "inline-flex items-center gap-2 rounded-md px-5 py-3 font-medium transition";

export default function Page() {
  const initials = profile.name.split(" ").map((w) => w[0]).join("");
  const links = [
    { href: profile.resume, label: "Resume", Icon: Download },
    { href: profile.coverletter, label: "Cover Letter", Icon: Download },
    { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: profile.github, label: "GitHub", Icon: Github },
  ].filter((l) => l.href);

  return (
    <>
      <Nav name={profile.name} />
      <main>
        <section id="top" className="bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 px-6 py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
            <div>
              <h1 className="mb-4 text-5xl font-bold md:text-6xl">{profile.name}</h1>
              <p className="mb-6 text-2xl text-slate-200">{profile.title}</p>
              <p className="mb-8 text-lg text-slate-300">{profile.tagline}</p>
              <div className="flex flex-wrap gap-3">
                <a href="#contact" className={`${btn} bg-white text-slate-900 hover:bg-slate-200`}>Get in touch</a>
                {links.map(({ href, label, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className={`${btn} border border-white/40 hover:bg-white/10`}>
                    <Icon className="h-4 w-4" /> {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              {profile.photo ? (
                <img src={profile.photo} alt={profile.name} className="h-72 w-72 rounded-full border-4 border-white object-cover shadow-2xl" />
              ) : (
                <div aria-hidden className="flex h-72 w-72 items-center justify-center rounded-full border-4 border-white text-7xl font-bold shadow-2xl">{initials}</div>
              )}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="mb-6 text-4xl font-bold">About Me</h2>
          <p className="max-w-4xl text-lg leading-relaxed text-slate-300">{profile.about}</p>
        </section>

        <Explorer />

        <section id="career" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="mb-8 text-4xl font-bold">Career Timeline</h2>
          <ol className="space-y-6">
            {timeline.map((item) => (
              <li key={item.role} className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
                <Briefcase />
                <div>
                  <h3 className="text-xl font-bold">{item.role}</h3>
                  <p className="text-slate-300">{item.company}</p>
                  <p className="text-sm text-slate-400">{item.period}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="mb-8 text-center text-4xl font-bold">Contact Me</h2>
          <ContactForm email={profile.email} />
        </section>
      </main>
      <footer className="border-t border-slate-800 py-8 text-center text-slate-400">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
