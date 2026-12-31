import { Section, SectionHeading, Reveal } from "../ui/Section";
import { profile, education, certification } from "../../data/profile";
import cap from "../../assets/cap.svg";

export default function EducationSection() {
  return (
    <Section id="education">
      <SectionHeading title={`${profile.graduation.status} ${profile.graduation.asOf}.`} />

      <Reveal className="tile grid rounded-[44px] p-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:p-[18px]">
        <div className="well h-[284px] md:h-auto md:min-h-[420px]">
          <div className="glow" style={{ background: "radial-gradient(closest-side, #34d399, transparent)" }} />
          <img className="relative h-auto w-[84%]" src={cap} alt="" width="400" height="340" />
        </div>
        <div className="flex flex-col justify-center px-3.5 pb-6 pt-7 md:px-10 md:py-8">
          <h3 className="text-[29px] font-semibold leading-tight tracking-tight text-stone-50 md:text-4xl">{education.school}</h3>
          <p className="mt-1.5 text-[17px] text-[var(--mint)]">{education.degree}</p>
          <dl className="mt-7 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-[15px] text-[var(--text-dim)]">Period</dt>
              <dd className="mt-1 text-[17px] text-stone-100">{education.period}</dd>
            </div>
            <div>
              <dt className="text-[15px] text-[var(--text-dim)]">GPA</dt>
              <dd className="dot mt-0.5 text-[34px] !leading-none !text-[#74f0c0]">{education.gpa}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[15px] text-[var(--text-dim)]">Thesis</dt>
              <dd className="mt-1 leading-relaxed text-[var(--text)] [text-wrap:pretty]">{education.thesis}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[15px] text-[var(--text-dim)]">Certification</dt>
              <dd className="mt-1 leading-relaxed text-[var(--text)]">
                <span className="text-stone-100">{certification.title}.</span> {certification.detail}
              </dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </Section>
  );
}
