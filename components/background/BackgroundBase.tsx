export function BackgroundBase() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        // Match the original blurred circular glows with sampled radial
        // falloffs. No huge filtered offscreen raster surfaces are needed.
        backgroundImage: [
          "radial-gradient(circle at 64% calc(12vh + 14rem), rgba(47,140,255,.0227) 0px, rgba(47,140,255,.0168) 200px, rgba(47,140,255,.0068) 400px, rgba(47,140,255,.0015) 600px, rgba(47,140,255,0) 900px)",
          "radial-gradient(circle at 50% calc(18vh + 21rem), rgba(80,120,255,.0594) 0px, rgba(80,120,255,.0491) 200px, rgba(80,120,255,.0272) 400px, rgba(80,120,255,.0098) 600px, rgba(80,120,255,.0022) 800px, rgba(80,120,255,0) 1150px)",
          "linear-gradient(180deg,#0B0F1A 0%,#0A0A0D 100%)",
        ].join(", ")
      }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(80,120,255,0.045)_0%,transparent_34%,rgba(0,0,0,0.18)_76%,rgba(0,0,0,0.42)_100%)]" />
    </div>
  );
}
