"use client";

/**
 * Fixed site background: spectrum in light mode, starry sky in dark mode.
 * Does not scroll with the page.
 */
export function StarryBackground() {
  return (
    <>
      {/* Light mode: spectrum-style gradient (fixed) */}
      <div
        className="fixed inset-0 -z-10 block dark:hidden"
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(160deg, #fafafa 0%, #f0f4ff 18%, #e8f0fe 35%, #e0f2fe 50%, #ecfdf5 68%, #faf5ff 85%, #fafafa 100%)
            `,
          }}
        />
        {/* Very subtle grid in light mode */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />
        {/* Soft spectrum orbs */}
        <div
          className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[100vw] h-[80vh] rounded-full opacity-40 blur-[100px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)" }}
          aria-hidden
        />
        <div
          className="absolute top-1/2 -right-1/4 w-[80vw] h-[60vh] rounded-full opacity-30 blur-[80px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(34,197,94,0.12) 0%, transparent 70%)" }}
          aria-hidden
        />
        <div
          className="absolute -bottom-1/4 left-1/4 w-[70vw] h-[50vh] rounded-full opacity-25 blur-[90px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)" }}
          aria-hidden
        />
      </div>

      {/* Dark mode: starry sky (fixed) */}
      <div
        className="fixed inset-0 -z-10 hidden dark:block"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[#09090b]" />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />
        <div
          className="absolute inset-0 opacity-80"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Cg fill='%23fff' fill-opacity='0.4'%3E%3Ccircle cx='42' cy='38' r='0.6'/%3E%3Ccircle cx='128' cy='92' r='0.5'/%3E%3Ccircle cx='256' cy='12' r='0.8'/%3E%3Ccircle cx='310' cy='156' r='0.5'/%3E%3Ccircle cx='88' cy='208' r='0.6'/%3E%3Ccircle cx='180' cy='264' r='0.5'/%3E%3Ccircle cx='340' cy='320' r='0.7'/%3E%3Ccircle cx='52' cy='340' r='0.5'/%3E%3Ccircle cx='200' cy='48' r='0.5'/%3E%3Ccircle cx='368' cy='88' r='0.6'/%3E%3Ccircle cx='24' cy='128' r='0.5'/%3E%3Ccircle cx='156' cy='168' r='0.7'/%3E%3Ccircle cx='288' cy='248' r='0.5'/%3E%3Ccircle cx='72' cy='288' r='0.6'/%3E%3Ccircle cx='320' cy='44' r='0.5'/%3E%3Ccircle cx='112' cy='368' r='0.5'/%3E%3Ccircle cx='244' cy='132' r='0.6'/%3E%3Ccircle cx='36' cy='256' r='0.5'/%3E%3Ccircle cx='380' cy='200' r='0.5'/%3E%3Ccircle cx='168' cy='328' r='0.6'/%3E%3Ccircle cx='292' cy='364' r='0.5'/%3E%3C/g%3E%3Cg fill='%23fff' fill-opacity='0.25'%3E%3Ccircle cx='96' cy='52' r='0.4'/%3E%3Ccircle cx='220' cy='112' r='0.4'/%3E%3Ccircle cx='344' cy='272' r='0.4'/%3E%3Ccircle cx='64' cy='176' r='0.4'/%3E%3Ccircle cx='272' cy='196' r='0.4'/%3E%3Ccircle cx='148' cy='388' r='0.4'/%3E%3Ccircle cx='392' cy='128' r='0.4'/%3E%3Ccircle cx='16' cy='396' r='0.4'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "400px 400px",
          }}
        />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[120vw] h-[80vh] rounded-full bg-system-blue/[0.04] blur-[120px] pointer-events-none"
          aria-hidden
        />
        <div
          className="absolute bottom-0 right-0 w-[80vw] h-[60vh] rounded-full bg-system-blue/[0.02] blur-[100px] pointer-events-none"
          aria-hidden
        />
      </div>
    </>
  );
}
