import type { CSSProperties } from "react";
import type { Finish, Pattern } from "@/lib/catalog";

export type Ambience = "quente" | "neutra" | "fria";

/** Overlay que simula o relevo do ripado sobre qualquer textura. */
export const ripadoOverlay: CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 1.1%, rgba(0,0,0,0) 2.5%, rgba(0,0,0,0.68) 3.25%, rgba(0,0,0,0.68) 3.85%, rgba(255,255,255,0.12) 4%)",
  backgroundSize: "100% 100%",
};

export const planoOverlay: CSSProperties = {
  backgroundImage: [
    "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 28%, rgba(255,255,255,0) 68%, rgba(0,0,0,0.22) 100%)",
    "linear-gradient(90deg, transparent calc(33.33% - 1px), rgba(0,0,0,0.42) 33.33%, rgba(255,255,255,0.06) calc(33.33% + 1px), transparent calc(33.33% + 2px))",
    "linear-gradient(90deg, transparent calc(66.66% - 1px), rgba(0,0,0,0.42) 66.66%, rgba(255,255,255,0.06) calc(66.66% + 1px), transparent calc(66.66% + 2px))",
  ].join(", "),
};

export const patternOverlay: Record<Pattern, CSSProperties> = {
  ripado: ripadoOverlay,
  plano: planoOverlay,
  tv: ripadoOverlay,
};

const ambienceMap: Record<Ambience, { light: string; glow: string }> = {
  quente: { light: "rgba(255,196,128,0.30)", glow: "#ffd39a" },
  neutra: { light: "rgba(255,240,222,0.22)", glow: "#ffe9cd" },
  fria: { light: "rgba(160,200,255,0.20)", glow: "#bcd7ff" },
};

export function textureStyle(finish: Finish, position = "center"): CSSProperties {
  return {
    backgroundImage: `url("${finish.image}")`,
    backgroundSize: "cover",
    backgroundPosition: position,
    backgroundRepeat: "no-repeat",
  };
}

interface RoomSceneProps {
  finish: Finish;
  pattern: Pattern;
  ambience?: Ambience;
  led?: boolean;
  furniture?: "sofa" | "bed" | "none";
  className?: string;
}

/**
 * Cena de interior construída inteiramente em CSS com as texturas reais dos acabamentos.
 * Não usa imagens geradas: a textura é aplicada numa "parede" com iluminação e mobiliário.
 */
export function RoomScene({
  finish,
  pattern,
  ambience = "quente",
  led = true,
  furniture = "sofa",
  className = "",
}: RoomSceneProps) {
  const light = ambienceMap[ambience];

  return (
    <div className={`relative isolate overflow-hidden bg-[#070605] ${className}`}>
      {/* parede de fundo / penumbra da sala */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 90% at 50% 0%, #241c15 0%, #120e0b 48%, #070605 100%)`,
        }}
      />

      {/* painel de parede */}
      <div className="absolute inset-x-[7%] bottom-[22%] top-[5%] overflow-hidden rounded-t-sm shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
        <div className="absolute inset-0" style={textureStyle(finish)} />
        <div className="absolute inset-0" style={patternOverlay[pattern]} />

        {pattern === "tv" && (
          <>
            {led && (
              <div
                className="absolute left-1/2 top-[30%] aspect-video w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-2xl animate-pulse-soft"
                style={{ background: `radial-gradient(closest-side, ${light.glow}, transparent 100%)`, opacity: 0.85 }}
              />
            )}
            <div className="absolute left-1/2 top-[28%] aspect-video w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-[5px] bg-[#050506] p-[1.6%] shadow-[0_18px_40px_rgba(0,0,0,0.75)] ring-1 ring-white/10">
              <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[linear-gradient(135deg,#232830_0%,#0d1014_42%,#161a20_70%,#07080a_100%)]">
                <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0)_32%,rgba(255,255,255,0)_64%,rgba(255,255,255,0.06)_100%)]" />
              </div>
            </div>
          </>
        )}

        {/* luz ambiente */}
        <div
          className="absolute inset-0 transition-[background] duration-700"
          style={{
            background: `radial-gradient(85% 70% at 82% 6%, ${light.light}, transparent 62%), linear-gradient(180deg, rgba(0,0,0,0.18) 0%, transparent 22%, transparent 55%, rgba(0,0,0,0.42) 100%)`,
          }}
        />
        {/* vinheta lateral */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_35%,transparent_52%,rgba(0,0,0,0.55)_100%)]" />
        {/* rodapé */}
        <div className="absolute inset-x-0 bottom-0 h-[2.2%] bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(0,0,0,0.6))]" />
      </div>

      {/* teto */}
      <div className="absolute inset-x-0 top-0 h-[6%] bg-gradient-to-b from-black via-black/60 to-transparent" />

      {/* pendente com luz âmbar */}
      <div className="absolute right-[13%] top-0 flex flex-col items-center">
        <div className="w-px bg-gradient-to-b from-transparent to-white/25" style={{ height: "9%" }} />
        <div
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: light.glow, boxShadow: `0 0 22px 8px ${light.light}` }}
        />
      </div>

      {/* chão */}
      <div
        className="absolute inset-x-0 bottom-0 h-[22.5%]"
        style={{
          background: `linear-gradient(180deg, ${finish.hex}26 0%, rgba(28,20,14,0.92) 10%, #17110c 55%, #090605 100%)`,
        }}
      >
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.22)_0px,rgba(0,0,0,0.22)_1px,transparent_1px,transparent_90px)] opacity-60" />
        <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
      </div>

      {/* mobiliário */}
      {furniture === "sofa" && (
        <>
          <div className="absolute bottom-[6%] left-[3%] h-[11%] w-[37%] rounded-t-[18px] rounded-b-[6px] bg-[linear-gradient(180deg,#2a221c_0%,#17120e_100%)] shadow-[0_16px_30px_rgba(0,0,0,0.6)] ring-1 ring-white/5">
            <div className="absolute inset-x-[6%] top-[22%] h-[45%] rounded-[10px] bg-[linear-gradient(180deg,#332a22,#1e1813)] ring-1 ring-white/5" />
            <div className="absolute bottom-0 left-[8%] h-[22%] w-[12%] rounded-sm bg-black/50" />
            <div className="absolute bottom-0 right-[8%] h-[22%] w-[12%] rounded-sm bg-black/50" />
          </div>
          <div className="absolute bottom-[3.5%] right-[9%] h-[12%] w-[7%]">
            <div className="absolute bottom-0 left-1/2 h-[55%] w-[70%] -translate-x-1/2 rounded-b-[10px] rounded-t-[4px] bg-[linear-gradient(180deg,#2e2a26,#161310)] ring-1 ring-white/5" />
            <div className="absolute bottom-[50%] left-[18%] h-[70%] w-[26%] origin-bottom -rotate-[24deg] rounded-full bg-[#2e3a2c]" />
            <div className="absolute bottom-[50%] left-[42%] h-[85%] w-[24%] origin-bottom rotate-[6deg] rounded-full bg-[#243026]" />
            <div className="absolute bottom-[50%] right-[12%] h-[62%] w-[24%] origin-bottom rotate-[30deg] rounded-full bg-[#2a362a]" />
          </div>
        </>
      )}

      {furniture === "bed" && (
        <>
          <div className="absolute inset-x-[4%] bottom-[4%] h-[17%] rounded-t-[22px] bg-[linear-gradient(180deg,#332b25_0%,#1b1612_100%)] shadow-[0_-10px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/5">
            <div className="absolute left-[5%] top-[-22%] h-[52%] w-[30%] rounded-[14px] bg-[linear-gradient(180deg,#5a4a3c,#2c231c)] shadow-lg ring-1 ring-white/10" />
            <div className="absolute left-[38%] top-[-22%] h-[52%] w-[30%] rounded-[14px] bg-[linear-gradient(180deg,#5a4a3c,#2c231c)] shadow-lg ring-1 ring-white/10" />
            <div className="absolute inset-x-[2%] top-[34%] h-[40%] rounded-[12px] bg-[linear-gradient(180deg,#40352d,#241d18)]" />
          </div>
          <div className="absolute right-[10%] top-0 h-[8.5%] w-px bg-gradient-to-b from-transparent to-white/25" />
          <div className="absolute right-[10%] top-[8.5%] h-2 w-2 -translate-x-1/2 rounded-full" style={{ backgroundColor: light.glow, boxShadow: `0 0 22px 8px ${light.light}` }} />
        </>
      )}
    </div>
  );
}
