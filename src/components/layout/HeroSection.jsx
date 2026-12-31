import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { profile } from "../../data/profile";
import cap from "../../assets/cap.svg";
import Icon from "../ui/Icon";
import HeroGadget from "./HeroGadget";

export default function HeroSection() {
  const gadget = useRef(null);
  const reducedMotion = useReducedMotion();

  // The gadget turns to follow the mouse.
  const tilt = (e) => {
    if (!gadget.current || e.pointerType !== "mouse" || reducedMotion) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    gadget.current.style.setProperty("--ry", `${(x * 34 - 32).toFixed(1)}deg`);
    gadget.current.style.setProperty("--rx", `${(12 - y * 14).toFixed(1)}deg`);
  };
  const rest = () => {
    gadget.current?.style.removeProperty("--ry");
    gadget.current?.style.removeProperty("--rx");
  };

  return (
    <section id="home" className="hero field overflow-hidden px-5 pb-32 pt-32 md:px-6 md:pt-40" onPointerMove={tilt} onPointerLeave={rest}>
      <div className="rays" />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-14 min-[1100px]:grid-cols-[minmax(0,1fr)_470px] min-[1100px]:gap-16">
        <div>
          <p className="inset-pill gap-2.5 !rounded-[22px] py-2.5 pl-3 pr-4 text-[15px] leading-snug md:text-xl text-[#d6e4dd]">
            <img src={cap} alt="" width="46" height="39" />
            <span>
              <strong className="font-semibold text-[#8ff5cd]">{profile.graduation.status}</strong> {profile.graduation.asOf}
            </span>
          </p>
          <h1 className="dot mb-3.5 mt-7">{profile.role}</h1>
          <p className="font-serif text-[clamp(32px,3.6vw,48px)] leading-[1.1] text-[#a9c7ba]">{profile.roleAccent}</p>
          <p className="mt-6 max-w-[33em] text-[17px] leading-relaxed text-[var(--text)] [text-wrap:pretty] md:text-lg md:leading-relaxed">
            {profile.tagline}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={profile.cv} download className="btn btn-go flex-1 !px-4 sm:flex-none sm:!px-7">
              Download CV
              <Icon name="download" />
            </a>
            <a href="#contact" className="btn btn-dark flex-1 !px-4 sm:flex-none sm:!px-7">
              Get in touch
            </a>
          </div>
        </div>
        <HeroGadget ref={gadget} />
      </div>
    </section>
  );
}
