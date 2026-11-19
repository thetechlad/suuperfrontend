import { cx } from "@/components/ui";

export const orbitPos = [
  "top-[14%] left-[4%]",
  "top-[10%] right-[6%]",
  "top-[44%] left-[1%]",
  "top-[40%] right-[2%]",
  "bottom-[16%] left-[6%]",
  "bottom-[12%] right-[8%]",
  "bottom-[4%] left-[30%]",
  "top-[4%] left-[34%]",
];

/** Grid, colour glows and wave lines behind the dark hero panels. `focus` is where the grid fades from. */
export function HeroBackdrop({ focus = "50% 30%", waves = 3, waveHeight = "h-[200px]" }: { focus?: string; waves?: 2 | 3; waveHeight?: string }) {
  return (
    <>
      <div
        aria-hidden
        className="hero-grid absolute inset-0"
        style={{ maskImage: `radial-gradient(ellipse at ${focus}, #000 10%, transparent 70%)` }}
      />
      <div
        aria-hidden
        className="absolute -bottom-[440px] -left-[240px] size-[760px] animate-[float_9s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgb(0_194_168/.5),rgb(0_194_168/0)_65%)] blur-[30px]"
      />
      <div
        aria-hidden
        className="absolute -top-[280px] -right-[180px] size-[560px] rounded-full bg-[radial-gradient(circle,rgb(127_224_210/.26),rgb(127_224_210/0)_65%)] blur-[30px]"
      />
      <div
        aria-hidden
        className="absolute right-[18%] -bottom-[260px] size-[380px] rounded-full bg-[radial-gradient(circle,rgb(255_217_206/.2),rgb(255_217_206/0)_65%)] blur-[24px]"
      />
      <svg aria-hidden viewBox="0 0 1240 200" preserveAspectRatio="none" className={cx("absolute inset-x-0 bottom-0 w-full opacity-50", waveHeight)}>
        <path d="M0 120 C 200 60, 380 180, 620 110 S 1040 40, 1240 120" fill="none" stroke="#00C2A8" strokeWidth="1" />
        <path d="M0 150 C 240 90, 420 200, 640 140 S 1060 80, 1240 150" fill="none" stroke="#7FE0D2" strokeWidth="1" opacity=".6" />
        {waves === 3 && <path d="M0 175 C 260 130, 460 210, 680 165 S 1080 120, 1240 178" fill="none" stroke="#F7F6F2" strokeWidth="1" opacity=".25" />}
      </svg>
    </>
  );
}

