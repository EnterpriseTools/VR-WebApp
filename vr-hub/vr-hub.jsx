import { useState } from "react";

// ─────────────────────────────────────────────
// Axon Spark Design Tokens (approximated)
// ─────────────────────────────────────────────
const spark = {
  blue: "#0066CC",
  blueDark: "#004F9F",
  blueLight: "#E8F0FB",
  blueMid: "#3385D6",
  text: "#1A2233",
  textSecondary: "#4A5568",
  textMuted: "#718096",
  bg: "#F4F6F9",
  surface: "#FFFFFF",
  border: "#DDE3EC",
  borderLight: "#EDF0F5",
  success: "#1A7F4B",
  successBg: "#EBF8F1",
  radius: "8px",
  radiusMd: "12px",
  shadow: "0 1px 4px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)",
  shadowHover: "0 4px 16px rgba(0,102,204,0.12), 0 0 0 1px rgba(0,102,204,0.1)",
};

// ─────────────────────────────────────────────
// Icon Components (inline SVG, Spark-style)
// ─────────────────────────────────────────────
const Icon = ({ name, size = 24, color = spark.blue }) => {
  const icons = {
    afterAction: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4"/>
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
      </svg>
    ),
    cms: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
        <path d="M7 8l3 3-3 3M13 14h4"/>
      </svg>
    ),
    playlists: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15V6M18.5 18a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"/>
        <path d="M3 8h13M3 12h9M3 16h9"/>
      </svg>
    ),
    configure: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.07 4.93l-1.41 1.41M21 12h-2M19.07 19.07l-1.41-1.41M12 21v-2M4.93 19.07l1.41-1.41M3 12h2M4.93 4.93l1.41 1.41M12 3v2"/>
      </svg>
    ),
    insights: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
        <polyline points="16 7 22 7 22 13"/>
      </svg>
    ),
    help: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01"/>
      </svg>
    ),
    chevronRight: (
      <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6"/>
      </svg>
    ),
    chevronDown: (
      <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 12 15 18 9"/>
      </svg>
    ),
    qr: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/><rect x="5" y="5" width="3" height="3"/><rect x="16" y="5" width="3" height="3"/>
        <rect x="16" y="16" width="3" height="3"/><rect x="5" y="16" width="3" height="3"/>
      </svg>
    ),
    send: (
      <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
      </svg>
    ),
    sparkle: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l2.4 7.6H22l-6.4 4.6 2.4 7.6L12 17.2l-6 4.6 2.4-7.6L2 9.6h7.6L12 2z"/>
      </svg>
    ),
    close: (
      <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    ),
    vr: (
      <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 8h20v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8z"/>
        <circle cx="8.5" cy="13" r="2"/><circle cx="15.5" cy="13" r="2"/>
        <path d="M2 8l2-4h16l2 4"/>
      </svg>
    ),
  };
  return icons[name] || null;
};

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

// Pill / badge
const Badge = ({ children, color = spark.blueLight, textColor = spark.blue }) => (
  <span style={{
    background: color, color: textColor, fontSize: 11, fontWeight: 600,
    padding: "2px 8px", borderRadius: 100, letterSpacing: "0.02em",
    display: "inline-block", textTransform: "uppercase",
  }}>
    {children}
  </span>
);

// Accordion row for Configure Training
const AccordionRow = ({ title, description, isOpen, onToggle }) => (
  <div style={{
    borderBottom: `1px solid ${spark.borderLight}`,
    transition: "all 0.2s ease",
  }}>
    <button
      onClick={onToggle}
      style={{
        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 20px", background: "none", border: "none", cursor: "pointer",
        textAlign: "left", color: spark.text,
      }}
    >
      <span style={{ fontWeight: 600, fontSize: 14 }}>{title}</span>
      <span style={{ color: spark.textMuted, transition: "transform 0.2s", transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)" }}>
        <Icon name="chevronDown" />
      </span>
    </button>
    {isOpen && (
      <div style={{
        padding: "0 20px 16px 20px", color: spark.textSecondary, fontSize: 13.5,
        lineHeight: 1.6, background: spark.blueLight,
        borderLeft: `3px solid ${spark.blue}`,
      }}>
        {description}
      </div>
    )}
  </div>
);

// Configure Training expanded panel (inline on page)
const ConfigureTrainingPanel = ({ onClose }) => {
  const [openSection, setOpenSection] = useState(null);
  const toggle = (key) => setOpenSection(openSection === key ? null : key);

  const sections = [
    {
      key: "range",
      title: "Range Skill Configuration",
      description: "Define skill parameters for range-based VR training exercises. Set accuracy thresholds, time limits, and scoring rubrics for marksmanship and tactical shooting scenarios.",
    },
    {
      key: "vrbt",
      title: "vRBT Configuration",
      description: "Configure Virtual Reality-Based Training (vRBT) settings including environment variables, scenario difficulty, and deescalation response triggers for use-of-force training.",
    },
    {
      key: "prompt",
      title: "Prompt to Scenario",
      description: "Map conversational prompts and officer decisions to branching scenario outcomes. Define conditional logic that shapes how a scenario evolves based on trainee input.",
    },
    {
      key: "t3",
      title: "T3 Scenario Builder",
      description: "Build custom T3 training scenarios from scratch using the scenario editor. Combine environmental assets, NPC behaviors, and decision trees to author new training content.",
      badge: "Coming Soon",
    },
  ];

  return (
    <div style={{
      background: spark.surface, borderRadius: spark.radiusMd,
      border: `1px solid ${spark.border}`, boxShadow: spark.shadowHover,
      marginTop: 24, overflow: "hidden",
    }}>
      {/* Panel header */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "16px 20px", borderBottom: `1px solid ${spark.border}`,
        background: "linear-gradient(135deg, #EBF2FF 0%, #F4F6F9 100%)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Icon name="configure" size={20} />
          <span style={{ fontWeight: 700, fontSize: 15, color: spark.text }}>Configure Training</span>
          <Badge>4 modules</Badge>
        </div>
        <button onClick={onClose} style={{
          background: "none", border: "none", cursor: "pointer",
          color: spark.textMuted, padding: 4, borderRadius: 4,
        }}>
          <Icon name="close" />
        </button>
      </div>
      <div style={{ color: spark.textSecondary, fontSize: 13, padding: "10px 20px", borderBottom: `1px solid ${spark.borderLight}` }}>
        Expand a section below to configure training parameters for your VR scenarios.
      </div>
      {sections.map((s) => (
        <AccordionRow
          key={s.key}
          title={s.badge ? `${s.title}` : s.title}
          description={
            <div>
              {s.badge && <Badge color="#FFF3E0" textColor="#B06000">{s.badge}</Badge>}
              <p style={{ marginTop: s.badge ? 8 : 0 }}>{s.description}</p>
            </div>
          }
          isOpen={openSection === s.key}
          onToggle={() => toggle(s.key)}
        />
      ))}
    </div>
  );
};

// Nav card
const HubCard = ({ card, onClick, isActive }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: spark.surface,
        borderRadius: spark.radiusMd,
        border: `1.5px solid ${isActive ? spark.blue : hovered ? spark.blueMid : spark.border}`,
        boxShadow: hovered || isActive ? spark.shadowHover : spark.shadow,
        padding: "24px 24px 20px",
        cursor: "pointer",
        transition: "all 0.18s ease",
        transform: hovered && !isActive ? "translateY(-2px)" : "none",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        gap: 0,
      }}
    >
      {/* Top accent line on hover/active */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 3,
        background: isActive || hovered ? spark.blue : "transparent",
        transition: "background 0.18s",
        borderRadius: "12px 12px 0 0",
      }} />

      {/* Icon area */}
      <div style={{
        width: 44, height: 44, borderRadius: 10,
        background: isActive ? spark.blue : spark.blueLight,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 14, transition: "background 0.18s",
      }}>
        <Icon name={card.icon} size={22} color={isActive ? "#fff" : spark.blue} />
      </div>

      {/* Title */}
      <div style={{ fontWeight: 700, fontSize: 15, color: spark.text, marginBottom: 6 }}>
        {card.title}
      </div>

      {/* Description */}
      <div style={{ fontSize: 13, color: spark.textSecondary, lineHeight: 1.55, flexGrow: 1 }}>
        {card.description}
      </div>

      {/* Footer row */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginTop: 16, paddingTop: 12, borderTop: `1px solid ${spark.borderLight}`,
      }}>
        {card.tag && <Badge>{card.tag}</Badge>}
        <div style={{ marginLeft: "auto", color: spark.blue, opacity: hovered ? 1 : 0.5, transition: "opacity 0.18s" }}>
          <Icon name="chevronRight" />
        </div>
      </div>
    </div>
  );
};

// Axon Assist Chatbot
const AxonAssist = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm Axon Assist. I can help you find answers across all VR Hub documentation, release notes, training guides, and more. What do you need?",
    },
  ]);

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [
      ...m,
      { role: "user", text: input },
      { role: "assistant", text: "Thanks for your question! I'm searching the VR documentation for an answer. (This is a prototype — real responses would come from the Axon knowledge base.)" },
    ]);
    setInput("");
  };

  return (
    <>
      {/* Chat panel */}
      {open && (
        <div style={{
          position: "fixed", bottom: 84, right: 24, width: 360,
          background: spark.surface, borderRadius: spark.radiusMd,
          border: `1px solid ${spark.border}`,
          boxShadow: "0 8px 40px rgba(0,0,0,0.16)",
          display: "flex", flexDirection: "column", overflow: "hidden", zIndex: 1000,
          maxHeight: "calc(100vh - 120px)",
        }}>
          {/* Chat header */}
          <div style={{
            background: spark.blue, padding: "14px 16px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#fff" }}>
              <Icon name="sparkle" size={18} color="#fff" />
              <span style={{ fontWeight: 700, fontSize: 14 }}>Axon Assist</span>
              <Badge color="rgba(255,255,255,0.2)" textColor="#fff">VR Docs</Badge>
            </div>
            <button onClick={() => setOpen(false)} style={{
              background: "rgba(255,255,255,0.15)", border: "none", cursor: "pointer",
              color: "#fff", borderRadius: 6, padding: "3px 6px", lineHeight: 1,
            }}>
              <Icon name="close" />
            </button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1, overflowY: "auto", padding: 16,
            display: "flex", flexDirection: "column", gap: 12,
            maxHeight: 340, background: "#FAFBFD",
          }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                display: "flex",
                justifyContent: m.role === "user" ? "flex-end" : "flex-start",
              }}>
                <div style={{
                  maxWidth: "82%", padding: "9px 13px", borderRadius: 10,
                  fontSize: 13, lineHeight: 1.5,
                  background: m.role === "user" ? spark.blue : spark.surface,
                  color: m.role === "user" ? "#fff" : spark.text,
                  border: m.role === "assistant" ? `1px solid ${spark.border}` : "none",
                  borderBottomRightRadius: m.role === "user" ? 2 : 10,
                  borderBottomLeftRadius: m.role === "assistant" ? 2 : 10,
                }}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div style={{
            padding: "10px 12px", borderTop: `1px solid ${spark.border}`,
            display: "flex", gap: 8, background: spark.surface,
          }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about VR training..."
              style={{
                flex: 1, padding: "8px 12px", borderRadius: 8,
                border: `1px solid ${spark.border}`, fontSize: 13,
                outline: "none", color: spark.text, background: spark.bg,
              }}
            />
            <button
              onClick={send}
              style={{
                background: spark.blue, border: "none", borderRadius: 8,
                width: 36, height: 36, display: "flex", alignItems: "center",
                justifyContent: "center", cursor: "pointer", color: "#fff",
                flexShrink: 0,
              }}
            >
              <Icon name="send" />
            </button>
          </div>
          <div style={{ padding: "6px 12px 10px", fontSize: 11, color: spark.textMuted, textAlign: "center" }}>
            Powered by Axon Assist · Searches all VR documentation
          </div>
        </div>
      )}

      {/* Floating trigger button */}
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          position: "fixed", bottom: 24, right: 24, zIndex: 1001,
          background: open ? spark.blueDark : spark.blue,
          border: "none", borderRadius: 50, width: 52, height: 52,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", color: "#fff",
          boxShadow: "0 4px 20px rgba(0,102,204,0.35)",
          transition: "all 0.18s ease",
        }}
        title="Open Axon Assist"
      >
        {open ? <Icon name="close" /> : <Icon name="sparkle" />}
      </button>
      {!open && (
        <div style={{
          position: "fixed", bottom: 30, right: 84, zIndex: 1001,
          background: spark.text, color: "#fff", fontSize: 12, fontWeight: 600,
          padding: "5px 10px", borderRadius: 6, whiteSpace: "nowrap",
          pointerEvents: "none",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        }}>
          Axon Assist
        </div>
      )}
    </>
  );
};

// ─────────────────────────────────────────────
// Main Page Component
// ─────────────────────────────────────────────
export default function VRHub() {
  const [activeCard, setActiveCard] = useState(null);
  const [showConfigurePanel, setShowConfigurePanel] = useState(false);

  const cards = [
    {
      id: "aar",
      icon: "afterAction",
      title: "After Action Reviews",
      description: "Review completed VR training sessions. Analyze officer performance, scenario outcomes, and access coaching feedback.",
      tag: "Reviews",
    },
    {
      id: "cms",
      icon: "cms",
      title: "CMS",
      description: "Push VR content and playlists to devices across your fleet. Manage content distribution from a central library.",
      tag: "Content",
    },
    {
      id: "playlists",
      icon: "playlists",
      title: "Playlists",
      description: "Build training playlists from existing VR scenarios. Link directly to CMS to push assembled playlists to devices.",
      tag: "Playlists",
    },
    {
      id: "configure",
      icon: "configure",
      title: "Configure Training",
      description: "Customize training scenarios with Range Skills, vRBT, Prompt to Scenario, and T3 Scenario Builder.",
      tag: "Configure",
    },
    {
      id: "insights",
      icon: "insights",
      title: "Insights",
      description: "Explore training trends, activity data, and performance analytics. Connected to TREND data for agency-wide visibility.",
      tag: "Analytics",
    },
    {
      id: "help",
      icon: "help",
      title: "Help & Resources",
      description: "Access release notes, documentation links, and Axon Assist — an AI chatbot trained on all VR documentation.",
      tag: "Support",
    },
  ];

  const handleCardClick = (card) => {
    if (card.id === "configure") {
      setShowConfigurePanel((v) => !v);
      setActiveCard(card.id === activeCard ? null : card.id);
    } else {
      setActiveCard(card.id === activeCard ? null : card.id);
      setShowConfigurePanel(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", background: spark.bg,
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      display: "flex",
    }}>
      {/* ── Mock side nav strip (evidence.com already has this) ── */}
      <div style={{
        width: 56, background: "#0D1B2A", flexShrink: 0,
        display: "flex", flexDirection: "column", alignItems: "center",
        paddingTop: 16, gap: 4,
      }}>
        {/* Axon wordmark placeholder */}
        <div style={{
          width: 32, height: 32, borderRadius: 6, background: spark.blue,
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 12,
        }}>
          <span style={{ color: "#fff", fontWeight: 900, fontSize: 13 }}>A</span>
        </div>
        {/* Nav items */}
        {["Evidence", "VR", "Fleet", "Admin"].map((label, i) => (
          <div key={label} title={label} style={{
            width: 40, height: 40, borderRadius: 8, marginBottom: 2,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: label === "VR" ? spark.blue : "transparent",
            cursor: "pointer",
          }}>
            {label === "VR" ? (
              <Icon name="vr" size={20} color="#fff" />
            ) : (
              <div style={{
                width: 20, height: 20, borderRadius: 4,
                background: "rgba(255,255,255,0.15)",
              }} />
            )}
          </div>
        ))}
        <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 9, marginTop: 4, textAlign: "center", lineHeight: 1.2 }}>
          side<br/>nav
        </div>
      </div>

      {/* ── Main content area ── */}
      <div style={{ flex: 1, overflowY: "auto" }}>

        {/* Breadcrumb */}
        <div style={{
          padding: "12px 32px 0",
          display: "flex", alignItems: "center", gap: 6,
          fontSize: 12, color: spark.textMuted,
        }}>
          <span>evidence.com</span>
          <Icon name="chevronRight" />
          <span style={{ color: spark.blue, fontWeight: 500 }}>VR Hub</span>
        </div>

        {/* ── Page Header ── */}
        <div style={{
          padding: "24px 32px 28px",
          borderBottom: `1px solid ${spark.border}`,
          background: spark.surface,
          display: "flex", alignItems: "flex-start", justifyContent: "space-between",
          flexWrap: "wrap", gap: 16,
        }}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            {/* VR icon badge */}
            <div style={{
              width: 52, height: 52, borderRadius: 12, flexShrink: 0,
              background: "linear-gradient(135deg, #0066CC 0%, #3385D6 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 12px rgba(0,102,204,0.3)",
            }}>
              <Icon name="vr" size={26} color="#fff" />
            </div>
            <div>
              <h1 style={{
                margin: 0, fontSize: 26, fontWeight: 800, color: spark.text,
                letterSpacing: "-0.3px", lineHeight: 1.2,
              }}>
                VR Hub
              </h1>
              <p style={{
                margin: "6px 0 0", fontSize: 14.5, color: spark.textSecondary,
                lineHeight: 1.55, maxWidth: 540,
              }}>
                Manage your agency's VR training program — review sessions, configure scenarios, push content to devices, and track training outcomes across your team.
              </p>
            </div>
          </div>

          {/* CTA */}
          <button style={{
            display: "flex", alignItems: "center", gap: 8,
            background: spark.blue, color: "#fff",
            border: "none", borderRadius: 8, padding: "10px 20px",
            fontWeight: 700, fontSize: 14, cursor: "pointer",
            boxShadow: "0 2px 8px rgba(0,102,204,0.25)",
            whiteSpace: "nowrap", flexShrink: 0,
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = spark.blueDark}
          onMouseLeave={(e) => e.currentTarget.style.background = spark.blue}
          >
            <Icon name="qr" size={18} />
            Get QR Code
          </button>
        </div>

        {/* ── Card Grid ── */}
        <div style={{ padding: "32px 32px 0" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 20,
          }}>
            {cards.map((card) => (
              <HubCard
                key={card.id}
                card={card}
                isActive={activeCard === card.id}
                onClick={() => handleCardClick(card)}
              />
            ))}
          </div>

          {/* ── Configure Training Accordion Panel (inline) ── */}
          {showConfigurePanel && (
            <ConfigureTrainingPanel onClose={() => {
              setShowConfigurePanel(false);
              setActiveCard(null);
            }} />
          )}

          {/* ── "Navigated to" placeholder for other cards ── */}
          {activeCard && activeCard !== "configure" && (
            <div style={{
              marginTop: 24, padding: "20px 24px",
              background: spark.surface, border: `1px solid ${spark.border}`,
              borderRadius: spark.radiusMd, color: spark.textSecondary, fontSize: 14,
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <div style={{
                width: 8, height: 8, borderRadius: "50%", background: spark.blue, flexShrink: 0,
              }} />
              <span>
                <strong style={{ color: spark.text }}>
                  {cards.find((c) => c.id === activeCard)?.title}
                </strong>
                {" "}— this card would navigate to its dedicated page within the VR Hub.
              </span>
            </div>
          )}

          {/* Bottom padding */}
          <div style={{ height: 80 }} />
        </div>
      </div>

      {/* ── Persistent Axon Assist (global, every page) ── */}
      <AxonAssist />
    </div>
  );
}
