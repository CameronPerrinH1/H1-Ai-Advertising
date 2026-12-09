import { SkillsExplorer } from "./SkillsExplorer";

export function Skills() {
  return (
    <section id="skills" style={{ background: "#ffffff", color: "#0d0a17" }}>
      <div className="hb-wrap" style={{ maxWidth: "1320px", margin: "0 auto", boxSizing: "border-box", padding: "96px 40px", display: "flex", flexDirection: "column", gap: "56px" }}>
        {/* Features: interactive explorer */}
        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          <h2 suppressHydrationWarning className="hb-reveal" style={{ margin: "0 auto", textAlign: "center", maxWidth: "100%", fontFamily: "'Figtree', Helvetica, Arial, sans-serif", fontWeight: "600", fontSize: "clamp(34px, 4vw + 18px, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>
            {"Compassionate Conversations "}
            <span style={{ display: "block", fontFamily: "inherit", fontStyle: "normal", fontWeight: "inherit", letterSpacing: "inherit", color: "#5330f9" }}>
              {"That Lead to Tours"}
            </span>
          </h2>
          <SkillsExplorer />
        </div>
        {/* Trust strip with icon badges */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "20px 40px", paddingTop: "32px", borderTop: "1px solid #dedbe9" }}>
          <div suppressHydrationWarning className="hb-trust hb-reveal" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span className="hb-ring" style={{ width: "44px", height: "44px", flex: "none", boxSizing: "border-box", padding: "4px", borderRadius: "50%", background: "conic-gradient(from var(--hb-a, 210deg), #2a148f, #b47cff 35%, #5330f9 62%, #d7ccff 82%, #2a148f)" }}>
              <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img loading="lazy" decoding="async" src="/assets/img/icon-clock.svg" alt="" style={{ width: "22px", height: "22px" }} />
              </span>
            </span>
            <span style={{ fontSize: "16px", fontWeight: "600", color: "#0d0a17" }}>
              {"Converses with Leads 24/7"}
            </span>
          </div>
          <div suppressHydrationWarning className="hb-trust hb-reveal" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span className="hb-ring" style={{ width: "44px", height: "44px", flex: "none", boxSizing: "border-box", padding: "4px", borderRadius: "50%", background: "conic-gradient(from var(--hb-a, 210deg), #2a148f, #b47cff 35%, #5330f9 62%, #d7ccff 82%, #2a148f)" }}>
              <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img loading="lazy" decoding="async" src="/assets/img/icon-private.svg" alt="" style={{ width: "22px", height: "22px" }} />
              </span>
            </span>
            <span style={{ fontSize: "16px", fontWeight: "600", color: "#0d0a17" }}>
              {"Built to the Highest Data Privacy Standards"}
            </span>
          </div>
          <div suppressHydrationWarning className="hb-trust hb-reveal" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span className="hb-ring" style={{ width: "44px", height: "44px", flex: "none", boxSizing: "border-box", padding: "4px", borderRadius: "50%", background: "conic-gradient(from var(--hb-a, 210deg), #2a148f, #b47cff 35%, #5330f9 62%, #d7ccff 82%, #2a148f)" }}>
              <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img loading="lazy" decoding="async" src="/assets/img/icon-crm.svg" alt="" style={{ width: "22px", height: "22px" }} />
              </span>
            </span>
            <span style={{ fontSize: "16px", fontWeight: "600", color: "#0d0a17" }}>
              {"Syncs Every Tour to Your CRM"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
