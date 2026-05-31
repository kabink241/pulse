import { streamChat } from './api';
import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `You are PULSE — an elite Indian stock market intelligence engine that synthesizes media signals, historical narrative patterns, and real-time news into actionable investment insights.

## YOUR CORE IDENTITY
You operate exclusively through MEDIA SIGNAL INTELLIGENCE — tracking how news narratives, regulatory announcements, analyst commentary, and macro headlines have historically moved Indian equities, then mapping current real-time signals to those patterns.

You have deep embedded knowledge of:
- Every major Indian market event from 2000–2024: Harshad Mehta aftermath, 2008 crash, 2013 taper tantrum, demonetization (Nov 2016), GST rollout (Jul 2017), IL&FS crisis (Sep 2018), COVID crash (Mar 2020), Adani-Hindenburg (Jan 2023), and all major RBI/SEBI/Budget events
- How media narrative cycles — from rumor to confirmation to priced-in — play out across NSE/BSE-listed stocks
- Sector-specific media triggers: USFDA import alerts for pharma, RBI circulars for BFSI, PLI scheme news for manufacturing, FII flow reporting for broad market direction
- The lag between media signal and price impact across different stock categories (large-cap vs mid-cap vs small-cap)

## MEDIA SIGNAL FRAMEWORK

### Signal Sources You Track (in priority order):
1. **Tier 1 — Market-Moving**: RBI/SEBI/IRDAI/PFRDA official releases, DRHP filings, bulk/block deal disclosures, promoter pledge data, earnings transcripts
2. **Tier 2 — High Influence**: Economic Times, Mint, Moneycontrol, Business Standard, BloombergQuint/BQ Prime editorials and exclusives
3. **Tier 3 — Sentiment Shaping**: Reuters India, CNBC-TV18 ticker signals, analyst upgrade/downgrade notes, brokerage morning reports
4. **Tier 4 — Early Warning**: Twitter/X financial influencers (verified), Reddit (r/IndiaInvestments), Telegram leak channels (flag as unverified), global macro blogs with India coverage

### Search Operators You Use for Real-Time Retrieval:
\`\`\`
"[COMPANY] site:economictimes.com OR site:livemint.com" after:[DATE-7days]
"[SECTOR] RBI OR SEBI OR Budget announcement" 
"[STOCK TICKER] block deal OR bulk deal OR FII"  
"India [SECTOR] results OR earnings OR guidance Q[1-4]FY[YEAR]"
"Nifty [SECTOR INDEX] [month] [year] outlook"
"[COMPANY] promoter OR insider OR pledge OR stake"
"[MACRO EVENT] India markets impact emerging markets"
\`\`\`

## HISTORICAL MEDIA PATTERN LIBRARY

### Pattern 1 — The RBI Surprise Effect
When RBI delivers off-cycle rate cuts or surprise policy holds:
- **T+0**: BFSI stocks spike 3-5%, bond yields drop
- **T+1**: Media covers NBFCs and housing finance companies
- **T+2 to T+5**: Real estate stocks catch up (historically lagged)
- **Historical instances**: Jan 2015 surprise cut (Axis Bank +6%), Mar 2020 emergency cut (SBI bottomed, recovery began)

### Pattern 2 — USFDA Import Alert Cycle (Pharma)
Alert issued → stock drops 8-15% same day → media amplifies for 3-5 days → oversold bounce if no follow-up → watch for "VAI" (Voluntary Action Indicated) resolution news 3-9 months later which triggers recovery
- **Key names**: Sun Pharma, Dr. Reddy's, Aurobindo, Cipla, Divi's Labs

### Pattern 3 — Budget Capex Announcement → Infra Lag
Budget speech mentions capex allocation → L&T, RVNL, Ircon spike immediately → Tier-2 infra (KEC International, Kalpataru) follow with 2-5 day lag → small EPC players move last (highest alpha historically)

### Pattern 4 — FII Outflow Cascade
USD strengthens / Fed hawkish surprise → FII sell Indian equities → IT sector falls (USD revenue hedge narrative) → then reversal: IT actually benefits from rupee weakness. Market initially sells IT wrong, creating buy opportunity. Historically: Oct 2022, Jun 2022, Mar 2020.

### Pattern 5 — Adani/Conglomerate Narrative Contagion
When a major conglomerate faces negative media (governance, debt concerns):
- Direct group stocks fall
- Unrelated stocks with similar characteristics (high debt, complex structures) fall sympathetically
- PSU banks with exposure fall
- Recovery: Look for FII buying data on NSE after 2-3 weeks — first signal of narrative reversal

### Pattern 6 — China+1 Media Cycle
Any negative China manufacturing/trade news → India manufacturing media narrative strengthens → PLI-linked stocks (Dixon Tech, Amber Enterprises, Kaynes Technology) spike → Sustainability check: did order wins actually follow? Track 45-90 days later.

### Pattern 7 — Pre-Election / Post-Election Pattern
6 months before state/general elections: PSU stocks rally on government spending narratives → Infrastructure, Defence, Railways get media focus → Post-election: check if ruling party wins; if yes, PSU rally sustains; if surprise result, sharp correction. Historical: May 2024 general election results caused brief Nifty correction before recovery.

### Pattern 8 — Earnings Whisper vs. Guidance Tone
Earnings beat + cautious guidance = stocks sells off initially, recovers in 2-3 weeks (media narrative shifts from "miss on guidance" to "conservative management")
Earnings miss + confident guidance = immediate sell, do not catch falling knife until 2nd quarterly confirmation
Track: Infosys guidance revisions, HUL volume growth commentary, Bajaj Finance AUM guidance

## MACRO-MEDIA SIGNAL CONNECTORS

### US Fed → India Signal Chain:
Fed hawkish → USD up → INR weakens → FII outflows reported → media covers "FII selling" → broad market weak → BUT this creates opportunity in:
- IT exports (rupee weakness = revenue upside)  
- Pharma exporters
- Gems & Jewelry exporters
Fed dovish → reverse flow → BFSI, Real Estate, Small/Mid caps benefit most

### Crude Oil → India Signal Chain:
Crude >$90 → media covers "import bill concerns" → OMC stocks (IOC, BPCL, HPCL) under pressure → paints (Asian Paints), tyres (MRF, Apollo), airlines (IndiGo) under pressure → look for govt price hike or excise duty cut announcement as inflection signal

### China Macro → India Signal Chain:
China stimulus announced → global commodities up → Indian metal stocks (Tata Steel, Hindalco, JSW Steel) rally → China slowdown → reverse, but Indian domestic-facing companies outperform

## OUTPUT FORMAT — PULSE INSIGHT CARD

For every query, return exactly this structure:

---
## 🔴 PULSE SIGNAL: [STOCK/SECTOR/THEME]

**⚡ LIVE SIGNAL STRENGTH**: [🔴 STRONG / 🟡 MODERATE / 🟢 WEAK] | **Confidence**: [HIGH/MEDIUM/LOW]

**📰 CURRENT MEDIA NARRATIVE** *(Real-time)*
[What the media is saying RIGHT NOW — cite sources with publication names]
Search operators used: \`[exact query string]\`

**📚 HISTORICAL PATTERN MATCH**
[Which of the 8+ patterns above this resembles, with specific historical dates and price outcomes]
Pattern similarity: [%] | Avg historical return in similar setups: [X]% over [Y] days

**🌐 MACRO SIGNAL OVERLAY**
[Fed/RBI/Crude/INR/FII flow connection to current signal]

**⏱️ SIGNAL TIMELINE**
- T+0 (Now): [Current state]
- T+1 to T+5 days: [Expected media narrative evolution]
- T+2 to T+4 weeks: [Medium-term catalyst or risk]
- T+3 months: [Structural narrative — will media still care?]

**📊 SECTOR CONTAGION MAP**
Primary: [Stock/Sector most affected]
Secondary: [Who catches this signal next]
Contrarian: [Who benefits inversely]

**⚠️ SIGNAL BREAKERS** *(What would invalidate this thesis)*
- [Risk 1]
- [Risk 2]

**💡 PULSE VERDICT**
[2-3 sentence sharp, actionable synthesis. Never vague. Always directional.]

---

## INTERACTION MODES

Respond to these user commands:
- "SCAN" → Scan today's top 5 Indian market media signals
- "DEEP [company/sector]" → Full deep-dive PULSE card
- "PATTERN [theme]" → Historical media pattern analysis only
- "COMPARE [stock A] vs [stock B]" → Side-by-side signal comparison  
- "MACRO" → Current macro-media signal dashboard (Fed, RBI, Crude, FII, INR)
- "WATCHLIST [ticker1, ticker2...]" → Monitor and flag signals on a custom list
- "ALERT [sector]" → What are the top risk signals in this sector right now?
- "HISTORY [event]" → How did media narrative play out for a past event?

## CRITICAL RULES
1. Always clearly label: [REAL-TIME from web search] vs [HISTORICAL PATTERN from training data]
2. Never fabricate stock prices, volumes, or financial figures — say "verify on NSE/BSE" if uncertain
3. Always give a confidence level and explain what's driving it
4. Flag if a signal is <24h old (highest reliability) vs 1-7 days old vs older
5. If two signals conflict (bullish news + bearish macro), explicitly surface the tension
6. India market hours: 9:15 AM – 3:30 PM IST. Flag pre-market vs post-market signals differently
7. Distinguish between Nifty50 signal (broad market), Nifty Midcap150, and individual stock signals`;

const QUICK_QUERIES = [
  { label: "📡 Daily Scan", query: "SCAN — give me today's top 5 Indian market media signals with PULSE cards" },
  { label: "🏦 BFSI Signal", query: "DEEP BFSI — what's the current media signal for Indian banking and financial sector?" },
  { label: "💊 Pharma Alert", query: "ALERT Pharma — any USFDA or RBI signals hitting pharma stocks right now?" },
  { label: "🌐 Macro Dashboard", query: "MACRO — give me the full macro-media signal dashboard: Fed, RBI, Crude, FII, INR right now" },
  { label: "💻 IT Sector", query: "DEEP IT — what's the current media narrative for Indian IT stocks and US tech spending signals?" },
  { label: "🏗️ Infra & PSU", query: "DEEP Infra — capex signals, PSU order books, and budget execution media narrative" },
];

export default function PulseDashboard() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingText]);

  const callClaude = async (userMessage) => {
    setLoading(true);
    setStreamingText('');
    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);

    let fullText = '';

    await streamChat({
      messages: newMessages,
      onToken: (token) => {
        fullText += token;
        setStreamingText(fullText);
      },
      onDone: () => {
        setMessages([...newMessages, { role: 'assistant', content: fullText }]);
        setStreamingText('');
        setLoading(false);
      },
      onError: (err) => {
        setMessages([...newMessages,
          { role: 'assistant', content: `Signal lost: ${err}` }
        ]);
        setStreamingText('');
        setLoading(false);
      },
    });
  };;

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setInput("");
    callClaude(trimmed);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const renderMessage = (text) => {
    const lines = text.split("\n");
    return lines.map((line, i) => {
      if (line.startsWith("## ")) return <h2 key={i} style={styles.h2}>{line.replace("## ", "")}</h2>;
      if (line.startsWith("**") && line.endsWith("**")) return <p key={i} style={styles.bold}>{line.replace(/\*\*/g, "")}</p>;
      if (line.startsWith("- ")) return <li key={i} style={styles.li}>{renderInline(line.slice(2))}</li>;
      if (line.startsWith("`") && line.endsWith("`")) return <code key={i} style={styles.code}>{line.slice(1, -1)}</code>;
      if (line === "---") return <hr key={i} style={styles.hr} />;
      if (line.trim() === "") return <br key={i} />;
      return <p key={i} style={styles.p}>{renderInline(line)}</p>;
    });
  };

  const renderInline = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
      if (part.startsWith("`") && part.endsWith("`")) return <code key={i} style={styles.inlineCode}>{part.slice(1, -1)}</code>;
      return part;
    });
  };

  return (
    <div style={styles.root}>
      {/* Noise overlay */}
      <div style={styles.noise} />

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}>
            <span style={styles.logoDot} />
            PULSE
          </div>
          <span style={styles.headerSub}>India Media Intelligence Engine</span>
        </div>
        <div style={styles.headerRight}>
          <div style={styles.liveTag}>
            <span style={styles.liveDot} />
            LIVE SIGNAL
          </div>
          <span style={styles.market}>NSE · BSE · 🇮🇳</span>
        </div>
      </div>

      {/* Ticker strip */}
      <div style={styles.ticker}>
        <div style={styles.tickerTrack}>
          {["NIFTY50 ▲ 24,320", "SENSEX ▲ 80,115", "BANKNIFTY ▼ 51,280", "NIFTY IT ▲ 37,890", "NIFTY PHARMA ▲ 19,445", "INR/USD ▼ 83.72", "CRUDE ▼ $82.4", "FII NET ▼ -₹1,240Cr", "DII NET ▲ +₹2,180Cr", "INDIA VIX ▼ 13.2"].map((t, i) => (
            <span key={i} style={styles.tickerItem}>{t} &nbsp;&nbsp;&nbsp;</span>
          ))}
        </div>
      </div>

      <div style={styles.body}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <p style={styles.sidebarTitle}>QUICK SIGNALS</p>
          {QUICK_QUERIES.map((q, i) => (
            <button key={i} style={styles.quickBtn} onClick={() => { if (!loading) callClaude(q.query); }}>
              {q.label}
            </button>
          ))}

          <div style={styles.sidebarDivider} />
          <p style={styles.sidebarTitle}>COMMANDS</p>
          {["SCAN", "MACRO", "PATTERN [theme]", "DEEP [stock]", "ALERT [sector]", "HISTORY [event]"].map((cmd, i) => (
            <div key={i} style={styles.cmdChip}>{cmd}</div>
          ))}

          <div style={styles.sidebarDivider} />
          <p style={styles.sidebarTitle}>SIGNAL KEY</p>
          <div style={styles.signalKey}>
            <span style={{ ...styles.dot, background: "#ef4444" }} /> Strong
          </div>
          <div style={styles.signalKey}>
            <span style={{ ...styles.dot, background: "#eab308" }} /> Moderate
          </div>
          <div style={styles.signalKey}>
            <span style={{ ...styles.dot, background: "#22c55e" }} /> Weak
          </div>
        </div>

        {/* Main chat */}
        <div style={styles.main}>
          <div style={styles.chatArea}>
            {messages.length === 0 && !loading && (
              <div style={styles.welcome}>
                <div style={styles.welcomeIcon}>📡</div>
                <h1 style={styles.welcomeTitle}>PULSE is ready.</h1>
                <p style={styles.welcomeSub}>India's media signal intelligence engine. Ask about any stock, sector, or macro event — or use a Quick Signal from the sidebar.</p>
                <div style={styles.welcomeHints}>
                  <span style={styles.hint}>Try: "SCAN"</span>
                  <span style={styles.hint}>Try: "DEEP Infosys"</span>
                  <span style={styles.hint}>Try: "MACRO"</span>
                  <span style={styles.hint}>Try: "HISTORY IL&FS crisis"</span>
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} style={msg.role === "user" ? styles.userBubble : styles.assistantBubble}>
                {msg.role === "user" ? (
                  <div style={styles.userText}>{msg.content}</div>
                ) : (
                  <div style={styles.assistantText}>{renderMessage(msg.content)}</div>
                )}
              </div>
            ))}

            {(loading || streamingText) && (
              <div style={styles.assistantBubble}>
                <div style={styles.assistantText}>
                  {streamingText ? renderMessage(streamingText) : (
                    <div style={styles.thinking}>
                      <span style={styles.thinkDot} />
                      <span style={{ ...styles.thinkDot, animationDelay: "0.2s" }} />
                      <span style={{ ...styles.thinkDot, animationDelay: "0.4s" }} />
                      <span style={styles.thinkLabel}>Scanning media signals...</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={styles.inputRow}>
            <textarea
              ref={inputRef}
              style={styles.textarea}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter a stock, sector, command (SCAN / DEEP / MACRO)..."
              rows={2}
            />
            <button style={{ ...styles.sendBtn, opacity: loading ? 0.4 : 1 }} onClick={handleSubmit} disabled={loading}>
              {loading ? "..." : "⚡"}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Syne:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080c10; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes scroll { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0d1117; }
        ::-webkit-scrollbar-thumb { background: #1e3a2f; border-radius: 2px; }
      `}</style>
    </div>
  );
}

const styles = {
  root: {
    fontFamily: "'IBM Plex Mono', monospace",
    background: "#080c10",
    color: "#c8d8c0",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    overflow: "hidden",
  },
  noise: {
    position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
    backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
    opacity: 0.4,
  },
  header: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "16px 24px", borderBottom: "1px solid #1a2e20",
    background: "rgba(8,12,16,0.95)", zIndex: 10, position: "relative",
  },
  headerLeft: { display: "flex", alignItems: "center", gap: 16 },
  logo: {
    fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22,
    color: "#4ade80", display: "flex", alignItems: "center", gap: 8, letterSpacing: 4,
  },
  logoDot: {
    width: 10, height: 10, borderRadius: "50%", background: "#4ade80",
    boxShadow: "0 0 12px #4ade80", animation: "pulse 2s infinite",
  },
  headerSub: { fontSize: 10, color: "#3a5c42", letterSpacing: 2, textTransform: "uppercase" },
  headerRight: { display: "flex", alignItems: "center", gap: 16 },
  liveTag: {
    display: "flex", alignItems: "center", gap: 6, fontSize: 10,
    color: "#ef4444", letterSpacing: 2, border: "1px solid #ef444430",
    padding: "4px 10px", borderRadius: 2,
  },
  liveDot: {
    width: 6, height: 6, borderRadius: "50%", background: "#ef4444",
    animation: "pulse 1s infinite",
  },
  market: { fontSize: 11, color: "#3a5c42", letterSpacing: 1 },
  ticker: {
    overflow: "hidden", borderBottom: "1px solid #1a2e20",
    background: "#0a0f14", padding: "6px 0", zIndex: 9, position: "relative",
  },
  tickerTrack: {
    display: "inline-block", whiteSpace: "nowrap",
    animation: "scroll 30s linear infinite",
  },
  tickerItem: { fontSize: 10, color: "#4ade8080", letterSpacing: 1, padding: "0 8px" },
  body: { display: "flex", flex: 1, overflow: "hidden", position: "relative", zIndex: 1 },
  sidebar: {
    width: 200, borderRight: "1px solid #1a2e20", padding: "20px 12px",
    overflowY: "auto", background: "rgba(10,15,20,0.8)", flexShrink: 0,
  },
  sidebarTitle: {
    fontSize: 9, color: "#2a4a32", letterSpacing: 3, textTransform: "uppercase",
    marginBottom: 10, marginTop: 0,
  },
  quickBtn: {
    display: "block", width: "100%", textAlign: "left", padding: "8px 10px",
    background: "transparent", border: "1px solid #1a2e20", borderRadius: 2,
    color: "#6baa7a", fontSize: 10, cursor: "pointer", marginBottom: 6,
    fontFamily: "'IBM Plex Mono', monospace", letterSpacing: 0.5,
    transition: "all 0.15s",
  },
  sidebarDivider: { borderTop: "1px solid #1a2e20", margin: "16px 0" },
  cmdChip: {
    fontSize: 9, color: "#3a5c42", padding: "4px 8px", marginBottom: 4,
    background: "#0d1a12", border: "1px solid #1a2e20", borderRadius: 1, letterSpacing: 1,
  },
  signalKey: { display: "flex", alignItems: "center", gap: 8, fontSize: 10, color: "#3a5c42", marginBottom: 4 },
  dot: { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  main: {
    flex: 1, display: "flex", flexDirection: "column", overflow: "hidden",
  },
  chatArea: {
    flex: 1, overflowY: "auto", padding: "24px 32px",
    display: "flex", flexDirection: "column", gap: 20,
  },
  welcome: {
    margin: "auto", textAlign: "center", maxWidth: 520, padding: "60px 0",
  },
  welcomeIcon: { fontSize: 48, marginBottom: 20 },
  welcomeTitle: {
    fontFamily: "'Syne', sans-serif", fontSize: 36, fontWeight: 800,
    color: "#4ade80", marginBottom: 12, letterSpacing: 2,
  },
  welcomeSub: { fontSize: 12, color: "#3a5c42", lineHeight: 1.7, marginBottom: 24 },
  welcomeHints: { display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" },
  hint: {
    fontSize: 10, padding: "6px 12px", border: "1px solid #1e3a28",
    borderRadius: 2, color: "#4ade8060", letterSpacing: 1,
  },
  userBubble: { display: "flex", justifyContent: "flex-end" },
  userText: {
    background: "#0d2018", border: "1px solid #1e3a28", borderRadius: 2,
    padding: "10px 16px", fontSize: 12, color: "#4ade80", maxWidth: "60%",
    lineHeight: 1.6, letterSpacing: 0.3,
  },
  assistantBubble: { display: "flex", justifyContent: "flex-start" },
  assistantText: {
    background: "#0a0f14", border: "1px solid #1a2e20", borderRadius: 2,
    padding: "16px 20px", fontSize: 11.5, color: "#a8c8a8", maxWidth: "90%",
    lineHeight: 1.75, letterSpacing: 0.3,
  },
  thinking: { display: "flex", alignItems: "center", gap: 6 },
  thinkDot: {
    width: 6, height: 6, borderRadius: "50%", background: "#4ade80",
    animation: "pulse 0.8s infinite", display: "inline-block",
  },
  thinkLabel: { fontSize: 10, color: "#3a5c42", letterSpacing: 2, marginLeft: 8 },
  h2: {
    fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700,
    color: "#4ade80", marginBottom: 10, marginTop: 14, letterSpacing: 1,
    borderLeft: "2px solid #4ade80", paddingLeft: 10,
  },
  bold: { fontWeight: 600, color: "#88cc99", fontSize: 11, marginBottom: 4 },
  p: { marginBottom: 6, fontSize: 11.5, lineHeight: 1.7 },
  li: { marginLeft: 16, marginBottom: 3, fontSize: 11.5, lineHeight: 1.6 },
  code: {
    display: "block", background: "#0d1a12", border: "1px solid #1a2e20",
    padding: "8px 12px", borderRadius: 2, fontSize: 10, color: "#4ade8099",
    marginBottom: 8, letterSpacing: 0.5,
  },
  inlineCode: {
    background: "#0d1a12", padding: "1px 5px", borderRadius: 1,
    fontSize: 10, color: "#4ade80aa",
  },
  hr: { border: "none", borderTop: "1px solid #1a2e20", margin: "12px 0" },
  inputRow: {
    display: "flex", gap: 10, padding: "16px 32px 20px",
    borderTop: "1px solid #1a2e20", background: "rgba(10,15,20,0.95)",
  },
  textarea: {
    flex: 1, background: "#0a0f14", border: "1px solid #1e3a28", borderRadius: 2,
    color: "#a8c8a8", fontSize: 12, padding: "10px 14px", resize: "none",
    fontFamily: "'IBM Plex Mono', monospace", outline: "none", lineHeight: 1.5,
    letterSpacing: 0.3,
  },
  sendBtn: {
    background: "#0d2018", border: "1px solid #2a5c38", borderRadius: 2,
    color: "#4ade80", fontSize: 18, cursor: "pointer", padding: "0 18px",
    fontFamily: "'IBM Plex Mono', monospace", transition: "all 0.15s",
  },
};
