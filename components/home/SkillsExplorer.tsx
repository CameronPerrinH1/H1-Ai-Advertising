"use client";

import { useState } from "react";
import { SKILLS } from "./skills-data";

const SOPHIE = "/assets/img/sophie-avatar.webp";
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The skills tab list and the dark demo panel with its live chat card.
 *
 * Animations come from home.css: bubbles and chips play in under `.hb-js .is-in`, and the
 * number, title and description replay `.hb-swap` on every change after the first. Keying
 * those elements on the selected skill remounts them, which restarts their animations.
 * The panel's own className never changes, so the `is-in` class public/assets/motion.js adds is left alone.
 */
export function SkillsExplorer() {
  const [picked, setPicked] = useState(0);
  const [changed, setChanged] = useState(false);
  const pick = (i: number) => {
    setPicked((i + SKILLS.length) % SKILLS.length);
    setChanged(true);
  };
  const s = SKILLS[picked]!;
  const swap = changed ? "hb-swap" : undefined;

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "stretch" }}>
      {/* Skill list. Only aria-selected flips, so the CSS transitions on the selected state play. */}
      <div
        suppressHydrationWarning
        id="sk-list"
        className="hb-reveal"
        role="tablist"
        aria-label="Concierge features"
        style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}
      >
        {SKILLS.map((skill, i) => (
          <button key={skill.title} role="tab" aria-selected={i === picked} onClick={() => pick(i)}>
            <span className="sk-n">{pad(i + 1)}</span>
            <span className="sk-t">{skill.title}</span>
            <span className="sk-a" aria-hidden="true">
              →
            </span>
          </button>
        ))}
      </div>

      {/* Demo panel */}
      <div
        suppressHydrationWarning
        role="tabpanel"
        className="hb-reveal"
        style={{
          flex: "999 1 560px",
          minWidth: "0",
          position: "relative",
          overflow: "hidden",
          boxSizing: "border-box",
          minHeight: "640px",
          borderRadius: "28px",
          background: "#0d0a17",
          color: "#f0eef8",
          padding: "40px",
          display: "flex",
          flexWrap: "wrap",
          gap: "32px",
          alignItems: "center",
        }}
      >
        <div
          className="hb-orb"
          aria-hidden="true"
          style={{
            position: "absolute",
            width: "640px",
            height: "640px",
            right: "-220px",
            top: "-200px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(83,48,249,0.42) 0%, rgba(83,48,249,0) 66%)",
          }}
        />
        <div style={{ position: "relative", flex: "1 1 240px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          <span
            style={{
              fontFamily: "'Sweet Sans Pro', 'Montserrat', Helvetica, Arial, sans-serif",
              fontWeight: "500",
              textTransform: "uppercase",
              fontSize: "11.5px",
              letterSpacing: "0.16em",
              color: "#b9a9ff",
            }}
          >
            {"Feature "}
            <span key={`n${picked}`} id="sk-num" className={swap}>
              {pad(picked + 1)}
            </span>
            {` / ${pad(SKILLS.length)}`}
          </span>
          <span
            key={`t${picked}`}
            id="sk-title"
            className={swap}
            style={{
              fontFamily: "'Inter', Helvetica, Arial, sans-serif",
              fontWeight: "600",
              fontSize: "clamp(26px, 1.6vw + 20px, 34px)",
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
            }}
          >
            {s.title}
          </span>
          <p
            key={`d${picked}`}
            id="sk-desc"
            className={swap}
            style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#a79fbf" }}
          >
            {s.desc}
          </p>
          <div style={{ display: "flex", gap: "10px", paddingTop: "8px" }}>
            <button
              aria-label="Previous feature"
              id="sk-prev"
              className="hb-ghost"
              onClick={() => pick(picked - 1)}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "999px",
                border: "1px solid #322b47",
                background: "transparent",
                color: "#f0eef8",
                padding: "0",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M14 9H4M8.5 4.5 4 9l4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              aria-label="Next feature"
              id="sk-next"
              className="hb-ghost"
              onClick={() => pick(picked + 1)}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "999px",
                border: "1px solid #322b47",
                background: "transparent",
                color: "#f0eef8",
                padding: "0",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M4 9h10M9.5 4.5 14 9l-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Live chat card */}
        <div
          style={{
            position: "relative",
            flex: "1 1 320px",
            minWidth: "0",
            maxWidth: "400px",
            margin: "0 auto",
            boxSizing: "border-box",
            background: "#F6F1F8",
            color: "#1E1530",
            fontFamily: "'Inter', sans-serif",
            borderRadius: "24px",
            padding: "18px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            boxShadow: "0 40px 80px -30px rgba(83,48,249,0.55)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", paddingBottom: "12px", borderBottom: "1px solid #E6DDEE" }}>
            <span style={{ position: "relative", width: "40px", height: "40px", flex: "none" }}>
              <img
                width="40"
                height="40"
                loading="lazy"
                decoding="async"
                src={SOPHIE}
                alt=""
                style={{ width: "40px", height: "40px", borderRadius: "999px", objectFit: "cover", display: "block" }}
              />
              <span
                style={{
                  position: "absolute",
                  right: "0",
                  bottom: "0",
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  background: "#2F8A5F",
                  border: "2px solid #F6F1F8",
                }}
              />
            </span>
            <span style={{ flex: "1", display: "flex", flexDirection: "column", lineHeight: "1.25" }}>
              <span style={{ fontSize: "15px", fontWeight: "600" }}>Sophie from Larkspur</span>
              <span style={{ fontSize: "12px", color: "#5C5170" }}>AI Community Concierge</span>
            </span>
            <span style={{ fontSize: "12px", color: "#5C5170" }} id="sk-time">
              {s.time}
            </span>
          </div>

          {s.banner && (
            <div
              key={`b${picked}`}
              style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "14px", background: "#B42318", color: "#FFFFFF" }}
            >
              <span
                aria-hidden="true"
                style={{ width: "38px", height: "38px", flex: "none", borderRadius: "10px", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
                  <path d="M3.5 10h17M8 3v4M16 3v4" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px", lineHeight: "1.25" }}>
                <span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#FFE4E0" }}>
                  {s.banner.label}
                </span>
                <span style={{ fontSize: "16px", fontWeight: "700" }}>{s.banner.title}</span>
                <span style={{ fontSize: "12.5px", color: "#FFE4E0" }}>{s.banner.when}</span>
              </span>
            </div>
          )}
          {/* Bubbles arrive one after another like a live conversation. */}
          <div key={`m${picked}`} id="sk-msgs" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {s.messages.map((m, i) => {
              const animationDelay = `${(0.12 + i * 0.38).toFixed(2)}s`;
              if (m.who === "video")
                return (
                  <div
                    key={i}
                    style={{ animationDelay, transformOrigin: "0 100%", marginLeft: "36px", maxWidth: "86%", display: "flex", flexDirection: "column", gap: "6px" }}
                  >
                    <div
                      role="img"
                      aria-label={`Video: ${m.text}, ${m.dur}`}
                      style={{ position: "relative", borderRadius: "16px", overflow: "hidden", aspectRatio: "16 / 9", background: "#1e1530" }}
                    >
                      <img
                        src="/assets/img/larkspur-daily-life.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                        style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                      <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "rgba(13,10,23,0.22)" }} />
                      <span
                        aria-hidden="true"
                        style={{ position: "absolute", left: "50%", top: "50%", width: "52px", height: "52px", margin: "-26px 0 0 -26px", borderRadius: "50%", background: "rgba(255,255,255,0.94)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 18px rgba(13,10,23,0.25)" }}
                      >
                        <svg width="18" height="20" viewBox="0 0 18 20">
                          <path d="M3 2.2v15.6a1 1 0 0 0 1.5.86l12.3-7.8a1 1 0 0 0 0-1.72L4.5 1.34A1 1 0 0 0 3 2.2z" fill="#4b1e7a" />
                        </svg>
                      </span>
                      <span
                        aria-hidden="true"
                        style={{ position: "absolute", left: "10px", top: "10px", padding: "3px 8px", borderRadius: "999px", background: "rgba(0,0,0,0.55)", color: "#FFFFFF", fontSize: "11.5px", fontWeight: "600" }}
                      >
                        {m.dur}
                      </span>
                    </div>
                    <span style={{ fontSize: "12px", color: "#5c5170" }}>{m.text}</span>
                  </div>
                );
              return m.who === "you" ? (
                <div
                  key={i}
                  style={{
                    animationDelay,
                    transformOrigin: "100% 100%",
                    alignSelf: "flex-end",
                    maxWidth: "82%",
                    background: "#4B1E7A",
                    color: "#FFFFFF",
                    padding: "10px 14px",
                    borderRadius: "18px 18px 4px 18px",
                    fontSize: "15px",
                    lineHeight: "1.45",
                  }}
                >
                  {m.text}
                </div>
              ) : (
                <div key={i} style={{ animationDelay, transformOrigin: "0 100%", display: "flex", gap: "8px", alignItems: "flex-end" }}>
                  <img
                    src={SOPHIE}
                    width="28"
                    height="28"
                    alt=""
                    style={{ width: "28px", height: "28px", borderRadius: "999px", objectFit: "cover", flex: "none" }}
                  />
                  <div
                    style={{
                      maxWidth: "86%",
                      background: "#FFFFFF",
                      border: "1px solid #E6DDEE",
                      padding: "12px 14px",
                      borderRadius: "18px 18px 18px 4px",
                      fontSize: "15px",
                      lineHeight: "1.5",
                    }}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}
          </div>
          {s.chips.length > 0 && (
          <div
            key={`c${picked}`}
            id="sk-chips"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              justifyContent: "flex-end",
              animationDelay: `${(0.12 + s.messages.length * 0.38).toFixed(2)}s`,
            }}
          >
            {s.chips.map((c) => (
              <span
                key={c}
                style={{
                  minHeight: "40px",
                  padding: "0 14px",
                  borderRadius: "999px",
                  border: "1px solid #4B1E7A",
                  background: "#FFFFFF",
                  color: "#4B1E7A",
                  fontSize: "14px",
                  fontWeight: "600",
                  display: "inline-flex",
                  alignItems: "center",
                }}
              >
                {c}
              </span>
            ))}
          </div>
          )}
          <p style={{ margin: "4px 0 0", textAlign: "center", fontSize: "11px", color: "#5C5170" }}>
            Sophie is an AI Community Concierge · Talk to a person
          </p>
        </div>
      </div>
    </div>
  );
}
