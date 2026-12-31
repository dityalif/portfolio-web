import { useState } from "react";
import portrait from "../../assets/images/SelfPortrait.webp";
import { profile } from "../../data/profile";
import Icon from "../ui/Icon";

// Stacked slabs behind the face give the gadget its thickness.
const layers = Array.from({ length: 14 }, (_, i) => 14 - i);

const screens = [
  { id: "me", label: "Me" },
  { id: "now", label: "Now" },
  { id: "stack", label: "Stack" },
];

export default function HeroGadget({ ref }) {
  const [screen, setScreen] = useState("me");

  return (
    <div className="stage">
      <div className="gadget" ref={ref}>
        {layers.map((n) => (
          <div key={n} className={n > 9 ? "gadget-layer back" : "gadget-layer"} style={{ transform: `translateZ(${n * -5}px)` }} />
        ))}

        <div className="gadget-face">
          <div className="flex items-center justify-between px-2.5 pb-[18px]" aria-hidden="true">
            <div className="grille">
              <i /><i /><i /><i /><i /><i />
            </div>
            <span className="led" />
          </div>

          <div className="bezel">
            <div className="screen" aria-live="polite">
              {screen === "me" && (
                <>
                  <img src={portrait} alt={`Portrait of ${profile.name}`} width="900" height="1200" />
                  <span className="dot absolute bottom-3 left-3.5 rounded-xl bg-[#011611]/85 px-3 pb-[5px] pt-[3px] text-[25px] leading-tight">
                    {profile.shortName}
                  </span>
                </>
              )}
              {screen === "now" && (
                <div className="pane">
                  <p className="dot">{profile.current.org}</p>
                  <p className="text-base leading-normal text-[#dcebe4]">
                    {profile.current.role}, {profile.current.since} to present. {profile.current.summary}
                  </p>
                </div>
              )}
              {screen === "stack" && (
                <div className="pane">
                  <p className="dot">Core stack</p>
                  <ul className="chips">
                    {profile.coreStack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="crt" />
            </div>
          </div>

          <div className="mt-auto grid grid-cols-3 gap-3.5 pb-[9px]" role="group" aria-label="Gadget screen">
            {screens.map((s) => (
              <button key={s.id} type="button" className="key" aria-pressed={screen === s.id} onClick={() => setScreen(s.id)}>
                <Icon name={s.id} />
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
