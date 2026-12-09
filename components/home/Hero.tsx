export function Hero() {
  return (
    <section style={{ position: "relative", overflow: "hidden" }}>
      <div className="hb-orb" aria-hidden="true" style={{ position: "absolute", width: "900px", height: "900px", right: "-220px", top: "-260px", borderRadius: "50%", background: "radial-gradient(circle, rgba(83,48,249,0.38) 0%, rgba(83,48,249,0) 68%)" }} />
      <div className="hb-wrap" style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", boxSizing: "border-box", padding: "88px 40px 96px", display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
        <div suppressHydrationWarning className="hb-hero-in" style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
          <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", padding: "8px 16px", border: "1px solid #322b47", borderRadius: "999px", fontFamily: "'Sweet Sans Pro', 'Montserrat', Helvetica, Arial, sans-serif", fontSize: "10.5px", fontWeight: "500", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a79fbf" }}>
            <span className="hb-pulse" aria-hidden="true" style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#856df7" }} />
            {"For Senior Living Communities"}
            <span className="hb-badge-extra">{" · AI Resident Acquisition System"}</span>
          </span>
          <h1 style={{ margin: "0", fontFamily: "'Figtree', Helvetica, Arial, sans-serif", fontWeight: "600", fontSize: "clamp(40px, 6vw + 16px, 68px)", lineHeight: "1", letterSpacing: "-0.02em", textWrap: "balance", maxWidth: "16ch" }}>
            {"Grow Occupancy. "}
            <span style={{ display: "block", fontFamily: "inherit", fontStyle: "normal", fontWeight: "inherit", letterSpacing: "inherit", color: "#856df7" }}>
              {"Reduce Reliance on Referral Agencies."}
            </span>
          </h1>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", fontWeight: "300", color: "#a79fbf", maxWidth: "58ch" }}>
            {"We bring local families to your website with targeted Google and Meta ads, then welcome them into an immersive, AI-guided tour of your community. Your custom-built AI Community Concierge has real, compassionate conversations, shows the spaces and moments that make you special, and books qualified tours on your sales team’s calendar. "}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a suppressHydrationWarning className="hb-primary" href="/book" style={{ minHeight: "52px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", padding: "16px 28px", borderRadius: "999px", background: "linear-gradient(105deg, #5330f9, #856df7)", color: "#ffffff", textDecoration: "none", fontFamily: "'Sweet Sans Pro', 'Montserrat', Helvetica, Arial, sans-serif", fontSize: "11.5px", fontWeight: "500", letterSpacing: "0.14em", textTransform: "uppercase", boxShadow: "0 12px 30px rgba(83,48,249,0.3)" }}>
              {"Book a Discovery Call"}
            </a>
            <a suppressHydrationWarning className="hb-ghost" href="#coordinator" style={{ minHeight: "52px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", padding: "16px 28px", borderRadius: "999px", border: "1px solid #322b47", color: "#f0eef8", textDecoration: "none", fontFamily: "'Sweet Sans Pro', 'Montserrat', Helvetica, Arial, sans-serif", fontSize: "11.5px", fontWeight: "500", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {"EXPERIENCE THE AI COMMUNITY CONCIERGE"}
            </a>
          </div>
          <ul style={{ margin: "8px 0 0", padding: "24px 0 0", listStyle: "none", borderTop: "1px solid #241e36", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "16px 28px" }}>
            <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.45", color: "#f0eef8" }}>
              <span aria-hidden="true" style={{ color: "#856df7", fontWeight: "600" }}>
                {"✓"}
              </span>
              {"End-to-End Patient Acquisition"}
            </li>
            <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.45", color: "#f0eef8" }}>
              <span aria-hidden="true" style={{ color: "#856df7", fontWeight: "600" }}>
                {"✓"}
              </span>
              {"Exclusive Leads & No Placement Fees"}
            </li>
            <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.45", color: "#f0eef8" }}>
              <span aria-hidden="true" style={{ color: "#856df7", fontWeight: "600" }}>
                {"✓"}
              </span>
              {"Custom-Built For You"}
            </li>
          </ul>
        </div>
        {/* Hero phone: ad-aware landing chat */}
        <div style={{ flex: "1 1 324px", display: "flex", justifyContent: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
            <img suppressHydrationWarning width="430" height="876" fetchPriority="high" className="hb-float" src="/assets/img/sl-hero-demo-poster.webp" data-anim="/assets/img/sl-hero-demo.webp" alt="Animated demo on a phone: a family member taps Larkspur Senior Living’s Facebook ad, then Sophie, the AI Community Concierge, learns about their mom, shows a photo of residents having coffee, a full-width video of the community garden and a photo of the reading lounge, and offers to show apartments." style={{ width: "340px", maxWidth: "100%", height: "auto", display: "block", filter: "drop-shadow(0 40px 60px rgba(83,48,249,0.35))" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
