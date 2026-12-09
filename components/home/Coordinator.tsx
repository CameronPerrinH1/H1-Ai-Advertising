export function Coordinator() {
  return (
    <section id="coordinator" style={{ color: "#0d0a17", backgroundColor: "#F5F5F5" }}>
      <div className="hb-wrap" style={{ maxWidth: "1320px", margin: "0 auto", boxSizing: "border-box", padding: "96px 40px", display: "flex", flexDirection: "column", gap: "56px" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", textAlign: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
            <span style={{ fontFamily: "'Sweet Sans Pro', 'Montserrat', Helvetica, Arial, sans-serif", fontWeight: "500", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.16em", color: "#5330f9" }}>
              {"Meet Your AI Community Concierge"}
            </span>
            <h2 suppressHydrationWarning className="hb-reveal" style={{ margin: "0", fontFamily: "'Figtree', Helvetica, Arial, sans-serif", fontWeight: "600", fontSize: "clamp(34px, 4vw + 18px, 52px)", lineHeight: "1.03", letterSpacing: "-0.02em", maxWidth: "100%" }}>
              {"An Immersive Community Tour, "}
              <span style={{ display: "block", fontFamily: "inherit", fontStyle: "normal", fontWeight: "inherit", letterSpacing: "inherit", color: "#5330f9" }}>
                {"Guided by an AI Concierge Built For You"}
              </span>
            </h2>
          </div>
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#423c54", maxWidth: "84ch", textWrap: "pretty" }}>
            {"Your AI Community Concierge welcomes every family into a guided, personal tour of your community. It asks what matters most, responds with real compassion, and shows the spaces and moments that fit, from the garden to the dining room. Guardrails keep every conversation in line with your approved sales playbook, and medical and financial questions are handed to your team."}
          </p>
        </div>
        {/* Mockups row */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 48px", justifyContent: "center", alignItems: "flex-start" }}>
          {/* 1: Google search ad */}
          <figure suppressHydrationWarning className="hb-reveal" style={{ margin: "0", width: "262px", display: "flex", flexDirection: "column", gap: "18px" }}>
            <div className="hb-phone" style={{ width: "262px", height: "544px", boxSizing: "border-box", padding: "10px", borderRadius: "40px", background: "#0d0a17" }}>
              <div style={{ width: "242px", height: "524px", borderRadius: "30px", overflow: "hidden" }}>
                <div role="img" aria-label="Google search results for memory care near me, with a sponsored Larkspur Senior Living ad for specialized memory care at the top" style={{ width: "390px", height: "844px", transform: "scale(0.62)", transformOrigin: "0 0", boxSizing: "border-box", background: "#FFFFFF", fontFamily: "Arial, Helvetica, sans-serif", color: "#202124", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ padding: "22px 16px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
                    <div style={{ fontFamily: "'Figtree', Arial, sans-serif", fontWeight: "600", fontSize: "30px", letterSpacing: "-0.02em" }}>
                      <span style={{ color: "#4285F4" }}>
                        {"G"}
                      </span>
                      <span style={{ color: "#EA4335" }}>
                        {"o"}
                      </span>
                      <span style={{ color: "#FBBC05" }}>
                        {"o"}
                      </span>
                      <span style={{ color: "#4285F4" }}>
                        {"g"}
                      </span>
                      <span style={{ color: "#34A853" }}>
                        {"l"}
                      </span>
                      <span style={{ color: "#EA4335" }}>
                        {"e"}
                      </span>
                    </div>
                    <div style={{ width: "100%", boxSizing: "border-box", height: "48px", borderRadius: "999px", border: "1px solid #DFE1E5", boxShadow: "0 1px 6px rgba(32,33,36,0.18)", display: "flex", alignItems: "center", gap: "12px", padding: "0 18px", fontSize: "17px" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9AA0A6" strokeWidth="2.4" aria-hidden="true">
                        <circle cx="10.5" cy="10.5" r="6.5" />
                        <path d="M15.5 15.5L21 21" />
                      </svg>
                      <span>
                        {"memory care near me"}
                      </span>
                    </div>
                    <div style={{ width: "100%", display: "flex", gap: "22px", fontSize: "14px", color: "#5F6368", borderBottom: "1px solid #EBEBEB" }}>
                      <span style={{ color: "#1A0DAB", fontWeight: "700", paddingBottom: "10px", borderBottom: "3px solid #1A0DAB" }}>
                        {"All"}
                      </span>
                      <span>
                        {"Maps"}
                      </span>
                      <span>
                        {"Images"}
                      </span>
                      <span>
                        {"News"}
                      </span>
                      <span>
                        {"Videos"}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: "18px 16px 16px", display: "flex", flexDirection: "column", gap: "10px", borderBottom: "8px solid #F1F3F4" }}>
                    <span style={{ fontSize: "14px", fontWeight: "700", color: "#202124" }}>
                      {"Sponsored"}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#4b1e7a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="18" height="15" viewBox="0 0 48 40" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
                          <path d="M24 4C30.5 12 30.5 26 24 35C17.5 26 17.5 12 24 4Z" />
                          <path d="M20 31C13 31 6 25 4 16C12 16 18 21 21 28" />
                          <path d="M28 31C35 31 42 25 44 16C36 16 30 21 27 28" />
                        </svg>
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                        <span style={{ fontSize: "15px", color: "#202124" }}>
                          {"Larkspur Senior Living"}
                        </span>
                        <span style={{ fontSize: "13px", color: "#4D5156" }}>
                          {"www.larkspurseniorliving.com › memory-care"}
                        </span>
                      </span>
                    </div>
                    <div style={{ position: "relative" }}>
                      <span style={{ fontSize: "21px", lineHeight: "1.3", color: "#1A0DAB" }}>
                        {"Specialized Memory Care | Secure, Homelike Setting | Tour With Our Team"}
                      </span>
                    </div>
                    <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#4D5156" }}>
                      {"Compassionate memory care in a safe, secure neighborhood with caregivers awake 24/7. Take a guided tour and meet our Memory Care Director."}
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", marginTop: "4px", borderTop: "1px solid #EBEBEB" }}>
                      <span style={{ fontSize: "16px", color: "#1A0DAB", padding: "12px 0", borderBottom: "1px solid #EBEBEB" }}>
                        {"Take a Guided Tour"}
                      </span>
                      <span style={{ fontSize: "16px", color: "#1A0DAB", padding: "12px 0", borderBottom: "1px solid #EBEBEB" }}>
                        {"Meet Our Care Team"}
                      </span>
                      <span style={{ fontSize: "16px", color: "#1A0DAB", padding: "12px 0" }}>
                        {"Schedule a Visit"}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div style={{ height: "12px", width: "46%", borderRadius: "6px", background: "#E8EAED" }} />
                    <div style={{ height: "18px", width: "82%", borderRadius: "6px", background: "#E8EAED" }} />
                    <div style={{ height: "12px", width: "94%", borderRadius: "6px", background: "#F1F3F4" }} />
                    <div style={{ height: "12px", width: "70%", borderRadius: "6px", background: "#F1F3F4" }} />
                    <div style={{ height: "12px", width: "40%", borderRadius: "6px", background: "#E8EAED", marginTop: "18px" }} />
                    <div style={{ height: "18px", width: "76%", borderRadius: "6px", background: "#E8EAED" }} />
                    <div style={{ height: "12px", width: "90%", borderRadius: "6px", background: "#F1F3F4" }} />
                  </div>
                </div>
              </div>
            </div>
            <figcaption style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: "'Sweet Sans Pro', 'Montserrat', Helvetica, Arial, sans-serif", fontWeight: "500", textTransform: "uppercase", fontSize: "11.5px", letterSpacing: "0.16em", color: "#5330f9" }}>
                {"STEP 01"}
              </span>
              <span style={{ fontFamily: "'Inter', Helvetica, Arial, sans-serif", fontWeight: "600", fontSize: "21px", lineHeight: "1.3", letterSpacing: "-0.005em" }}>
                {"A local family member taps your ad"}
              </span>
            </figcaption>
          </figure>
          {/* 2: Guided memory care tour (animated) */}
          <figure suppressHydrationWarning className="hb-reveal" style={{ margin: "0", width: "262px", display: "flex", flexDirection: "column", gap: "18px" }}>
            <div className="hb-phone" style={{ width: "262px", height: "544px", boxSizing: "border-box", padding: "10px", borderRadius: "40px", background: "#0d0a17" }}>
              <div style={{ width: "242px", height: "524px", borderRadius: "30px", overflow: "hidden" }}>
                <img loading="lazy" decoding="async" src="/assets/img/sl-step-tour.webp" alt="Animated chat: Sophie, Larkspur’s AI Community Concierge, greets a daughter exploring memory care, responds with compassion to her dad’s Alzheimer’s diagnosis and night-time wandering, then shares a short introduction video from Maria Delgado, the Memory Care Director." style={{ width: "242px", height: "524px", display: "block", objectFit: "cover" }} />
              </div>
            </div>
            <figcaption style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: "'Sweet Sans Pro', 'Montserrat', Helvetica, Arial, sans-serif", fontWeight: "500", textTransform: "uppercase", fontSize: "11.5px", letterSpacing: "0.16em", color: "#5330f9" }}>
                {"STEP 02"}
              </span>
              <span style={{ fontFamily: "'Inter', Helvetica, Arial, sans-serif", fontWeight: "600", fontSize: "21px", lineHeight: "1.3", letterSpacing: "-0.005em" }}>
                {"Your concierge welcomes them into a guided tour"}
              </span>
            </figcaption>
          </figure>
          {/* 3: Booking handoff (animated) */}
          <figure suppressHydrationWarning className="hb-reveal" style={{ margin: "0", width: "262px", display: "flex", flexDirection: "column", gap: "18px" }}>
            <div className="hb-phone" style={{ width: "262px", height: "544px", boxSizing: "border-box", padding: "10px", borderRadius: "40px", background: "#0d0a17" }}>
              <div style={{ width: "242px", height: "524px", borderRadius: "30px", overflow: "hidden" }}>
                <img loading="lazy" decoding="async" src="/assets/img/sl-step-book.webp" alt="Animated chat: Sophie invites the daughter to come in for a tour, she says yes, picks a Thursday 11:00 AM memory care tour with Maria, taps Let’s Book, and a notification shows the tour added to the community’s CRM with notes from the conversation." style={{ width: "242px", height: "524px", display: "block", objectFit: "cover" }} />
              </div>
            </div>
            <figcaption style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: "'Sweet Sans Pro', 'Montserrat', Helvetica, Arial, sans-serif", fontWeight: "500", textTransform: "uppercase", fontSize: "11.5px", letterSpacing: "0.16em", color: "#5330f9" }}>
                {"STEP 03"}
              </span>
              <span style={{ fontFamily: "'Inter', Helvetica, Arial, sans-serif", fontWeight: "600", fontSize: "21px", lineHeight: "1.3", letterSpacing: "-0.005em" }}>
                {"It books the tour straight onto your existing calendar"}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
