"use client";

const auroraStyles = `
  @keyframes aurora1 {
    0% { transform: translate(0, 0) scale(1); }
    100% { transform: translate(40px, 30px) scale(1.08); }
  }
  @keyframes aurora2 {
    0% { transform: translate(0, 0) scale(1); }
    100% { transform: translate(-35px, -45px) scale(1.12); }
  }
  @keyframes aurora3 {
    0% { transform: translate(-20px, 10px) scale(1); }
    100% { transform: translate(25px, -20px) scale(1.06); }
  }
`;

export function AuroraBackground() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: auroraStyles }} />
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden
      >
        <div
          className="absolute h-[800px] w-[800px] rounded-full opacity-[0.15]"
          style={{
            background: "#f0a500",
            filter: "blur(120px)",
            top: "-10%",
            left: "-15%",
            animation: "aurora1 20s infinite alternate ease-in-out",
          }}
        />
        <div
          className="absolute h-[800px] w-[800px] rounded-full opacity-[0.15]"
          style={{
            background: "#00d4aa",
            filter: "blur(120px)",
            bottom: "-12%",
            right: "-10%",
            animation: "aurora2 25s infinite alternate-reverse ease-in-out",
          }}
        />
        <div
          className="absolute h-[800px] w-[800px] rounded-full opacity-[0.15]"
          style={{
            background: "#7c3aed",
            filter: "blur(120px)",
            top: "35%",
            left: "30%",
            animation: "aurora3 18s infinite alternate ease-in-out",
          }}
        />
      </div>
    </>
  );
}
