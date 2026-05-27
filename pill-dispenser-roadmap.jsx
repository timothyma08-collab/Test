import { useState } from "react";

const phases = [
  {
    id: 1,
    phase: "Phase 1",
    title: "Prototype Refinement",
    icon: "⚙️",
    color: "#C8A96E",
    duration: "Weeks 1–6",
    steps: [
      {
        title: "Define the Core Mechanism",
        detail: "Decide on push-button, twist-open, or slide mechanism. The action should be one-handed, intuitive, and reliable after 1,000+ uses. Sketch 3 variants and test each.",
      },
      {
        title: "Ergonomics & Size",
        detail: "Target dimensions: fits in a pocket or palm. Roughly the size of a USB drive or small lighter. Test grip comfort for elderly hands (arthritis-friendly) and sweaty gym hands.",
      },
      {
        title: "Material Selection",
        detail: "ABS plastic for the shell (lightweight, moldable). Soft-touch TPE or silicone grip band. Food-safe PP or stainless interior pill chamber. Choose materials rated for repeated contact with medication.",
      },
      {
        title: "Build 2–3 Physical Iterations",
        detail: "Use a local 3D printing service (like Hubs.com or Shapeways) or a desktop FDM printer. Print, test, adjust. Don't fall in love with version 1.",
      },
      {
        title: "Real-World User Testing",
        detail: "Hand the prototype to 10 people: 3–4 seniors, 3–4 gym users, 2–3 everyday users. Watch them use it without instruction. Note every point of confusion, difficulty, or delight.",
      },
      {
        title: "Lock Your Final Design",
        detail: "After testing, commit to one design direction. Document every dimension, material, color, and feature. This becomes the spec for your CAD files.",
      },
    ],
  },
  {
    id: 2,
    phase: "Phase 2",
    title: "CAD & Engineering",
    icon: "📐",
    color: "#7EB8A4",
    duration: "Weeks 5–10",
    steps: [
      {
        title: "Create Professional CAD Files",
        detail: "Hire a product designer or mechanical engineer on Upwork, Fiverr, or Toptal. Provide your sketches and prototype. Request SolidWorks or Fusion 360 files with full tolerances and assembly drawings.",
      },
      {
        title: "Engineering Review",
        detail: "Have the CAD reviewed for manufacturability (DFM). Check wall thicknesses, draft angles for molding, snap-fit tolerances, and pill chamber clearance. Small errors here cost thousands later.",
      },
      {
        title: "Stress & Drop Testing Plan",
        detail: "Define pass/fail criteria: 1.5m drop onto concrete, 500 open/close cycles, waterproof rating goal (IPX4 minimum). Plan these tests for your pre-production samples.",
      },
      {
        title: "Create a Bill of Materials (BOM)",
        detail: "List every single component: shell, inner chamber, mechanism parts, grip band, logo plate, spring (if any). Note materials, quantities, and cost targets per unit.",
      },
    ],
  },
  {
    id: 3,
    phase: "Phase 3",
    title: "Business Plan",
    icon: "📋",
    color: "#E88C6B",
    duration: "Weeks 6–10",
    steps: [
      {
        title: "Executive Summary",
        detail: "Write a 1-page overview: what the product is, the problem it solves, who it's for, your revenue model, and your funding needs. This is what investors and partners read first.",
      },
      {
        title: "Market Research & Sizing",
        detail: "Research the global pill organizer/dispenser market (currently $1B+ and growing). Identify your TAM (Total Addressable Market), SAM (Serviceable), and SOM (your realistic share Year 1). Pull data from IBISWorld, Statista, or industry reports.",
      },
      {
        title: "Competitive Analysis",
        detail: "Buy and review 5 competing products from Amazon, CVS, and Walgreens. Score them on portability, ease of use, design, price, and reviews. Map where yours wins. Document this honestly.",
      },
      {
        title: "Customer Personas",
        detail: "Build 3 detailed personas: (1) Margaret, 68, takes daily medication, arthritic hands; (2) Jake, 32, gym 5x/week, takes pre-workout and vitamins; (3) Sarah, 45, busy professional, always on the go.",
      },
      {
        title: "Revenue Model & Pricing",
        detail: "Set your MSRP based on a 5–6x keystone from manufacturing cost. If COGS is $3–4, target retail at $16–24. Plan channels: DTC website (highest margin), Amazon, wholesale to pharmacies/gyms.",
      },
      {
        title: "Financial Projections (3 Years)",
        detail: "Build a simple P&L: units sold × price − COGS − marketing − overhead = profit. Year 1: 2,000–5,000 units. Year 2: 10,000–20,000 units. Year 3: retail partnerships + 50,000+ units. Model break-even point.",
      },
      {
        title: "Go-to-Market Strategy",
        detail: "Phase 1: Amazon + Shopify DTC. Phase 2: Outreach to independent pharmacies and gym chains. Phase 3: Pitch to CVS, Walmart, Target buyers. Detail your launch timeline and budget per channel.",
      },
      {
        title: "Operations Plan",
        detail: "Outline how orders get fulfilled: manufacturer → your garage/3PL warehouse → customer. Define your reorder trigger (when stock hits X units, reorder Y). Map lead times from your manufacturer.",
      },
    ],
  },
  {
    id: 4,
    phase: "Phase 4",
    title: "Legal & Intellectual Property",
    icon: "⚖️",
    color: "#9B8EC4",
    duration: "Weeks 8–14",
    steps: [
      {
        title: "Form Your Business Entity",
        detail: "File an LLC in your state (~$50–$200). Use LegalZoom, Stripe Atlas, or a local attorney. An LLC protects your personal assets from business liability. Get an EIN from the IRS (free, takes 10 minutes online).",
      },
      {
        title: "File a Provisional Patent",
        detail: "A provisional patent costs $320 (micro-entity) and gives you 12 months of 'patent pending' status. File it yourself at USPTO.gov or hire a patent attorney ($500–$1,500). Document your unique mechanism in detail.",
      },
      {
        title: "Utility Patent Application",
        detail: "Within 12 months of provisional filing, file a full utility patent. This covers how your mechanism functions. Budget $3,000–$8,000 with an attorney. This is your strongest protection.",
      },
      {
        title: "Design Patent",
        detail: "Also file a design patent for the visual appearance of your dispenser. Cheaper (~$1,500–$3,000 with attorney) and faster to grant. Protects the look, not just the function.",
      },
      {
        title: "Trademark Your Brand",
        detail: "Search USPTO.gov for your brand name and logo. File a trademark application (~$250–$350 per class). Protects your brand from copycats. Do this before you launch publicly.",
      },
      {
        title: "Product Liability Insurance",
        detail: "Required before selling any physical product. Get a general liability policy with product liability coverage. Budget $400–$1,200/year. Essential before approaching any retailer.",
      },
      {
        title: "Open a Business Bank Account",
        detail: "Separate business and personal finances from day one. Use Mercury (free, startup-friendly), Relay, or your local bank. Connect to accounting software immediately.",
      },
    ],
  },
  {
    id: 5,
    phase: "Phase 5",
    title: "Manufacturing",
    icon: "🏭",
    color: "#5B9BD5",
    duration: "Weeks 12–24",
    steps: [
      {
        title: "Choose Your Manufacturing Path",
        detail: "For <500 units: SLA/SLS 3D printing for a premium look. For 500–5,000 units: low-volume injection molding (aluminum tooling ~$3,000–$8,000). For 5,000+ units: full steel tooling (~$15,000–$40,000). Start with low-volume.",
      },
      {
        title: "Source Manufacturers",
        detail: "Domestic: Thomasnet.com for US factories (higher cost, easier communication, faster). International: Alibaba.com for China factories (lower cost, minimum orders). Request quotes from 5+ suppliers. Never sole-source.",
      },
      {
        title: "Vet Your Manufacturer",
        detail: "Request factory audit reports or visit in person. Check for ISO 9001 certification. Ask for 3 client references and call them. Use a sourcing agent like Guided Imports or Pacific Bridge for China vetting.",
      },
      {
        title: "Negotiate Terms",
        detail: "Never pay 100% upfront. Standard: 30% deposit, 70% before shipment. Negotiate unit pricing, tooling cost, sample cost, and minimum order quantity (MOQ). Get everything in a signed contract.",
      },
      {
        title: "Order Pre-Production Samples (T1)",
        detail: "Order 5–10 units from final tooling before bulk production. Test every unit: mechanism cycles, drop tests, pill fitment, finish quality. Document pass/fail against your spec. Approve or request corrections.",
      },
      {
        title: "First Production Run",
        detail: "Start conservatively: 500–1,000 units for your launch. This minimizes risk while you validate real market demand. Calculate your landed cost (unit cost + shipping + duties + warehousing).",
      },
      {
        title: "Quality Control",
        detail: "Hire a third-party QC inspector (QIMA, Bureau Veritas) to inspect your production run at the factory before shipment. ~$200–$400 per inspection. Catches problems before you pay the balance.",
      },
    ],
  },
  {
    id: 6,
    phase: "Phase 6",
    title: "Branding & Packaging",
    icon: "🎨",
    color: "#E8A838",
    duration: "Weeks 10–18",
    steps: [
      {
        title: "Name & Brand Identity",
        detail: "Choose a name that's simple, memorable, and available as a .com domain and trademark. Think: DailyDose, PillGo, CapsuleCo. Hire a brand designer on 99designs or Dribbble for logo + color palette + typography.",
      },
      {
        title: "Build Your Website",
        detail: "Use Shopify ($39/month) for e-commerce. Purchase a premium theme or hire a Shopify designer. Must-haves: product photos, 'how it works' section, reviews, simple checkout. Target load time under 2 seconds.",
      },
      {
        title: "Professional Product Photography",
        detail: "Hire a product photographer for white-background Amazon shots AND lifestyle shots (person at gym, senior taking medication, professional at desk). Budget $300–$800 for a shoot. These images sell your product.",
      },
      {
        title: "Packaging Design",
        detail: "Design a retail-ready box: your brand, product name, key benefits, how-to-use, ingredients/materials, barcode. Use sustainable materials (recycled cardboard) as a selling point. Print 500–1,000 units minimum for cost efficiency.",
      },
      {
        title: "Amazon Listing Optimization",
        detail: "Write keyword-rich title, bullet points, and A+ content. Use tools like Helium 10 or Jungle Scout for keyword research. Your main image must stand out in search results at thumbnail size.",
      },
    ],
  },
  {
    id: 7,
    phase: "Phase 7",
    title: "Launch & Marketing",
    icon: "🚀",
    color: "#E85B5B",
    duration: "Weeks 20–28",
    steps: [
      {
        title: "Pre-Launch Waitlist",
        detail: "Build a simple landing page (Carrd or Unbounce) 6–8 weeks before launch. Collect emails with a 'Get Early Access' offer. Aim for 200–500 emails. These are your first customers and reviewers.",
      },
      {
        title: "Amazon Launch Strategy",
        detail: "Use Amazon PPC (pay-per-click) ads from day one. Start with auto campaigns, then manual. Budget $20–$50/day to build sales velocity. The first 30 reviews are critical — send to your waitlist first.",
      },
      {
        title: "Social Media & Content",
        detail: "Create short-form video content for Instagram Reels and TikTok: unboxings, 'a day in the life,' testimonials. Target hashtags: #pillorganizer #gymlife #seniorfitness #dailyvitamins. Post 3–5x per week for 90 days.",
      },
      {
        title: "Influencer Outreach",
        detail: "Find micro-influencers (10k–100k followers) in fitness, senior wellness, and health niches. Offer free product + small commission. Use platforms like AspireIQ or reach out directly via DM. Aim for 10–20 partners at launch.",
      },
      {
        title: "PR & Press",
        detail: "Write a press release and pitch to health/wellness blogs, senior living publications, and fitness media. Use HARO (Help a Reporter Out) to get quoted as an expert. A single feature in a major publication can drive thousands of sales.",
      },
      {
        title: "Email Marketing",
        detail: "Use Klaviyo or Mailchimp. Build sequences: welcome series, abandoned cart, post-purchase follow-up asking for a review, and a 30-day check-in. Email remains the highest-ROI marketing channel.",
      },
    ],
  },
  {
    id: 8,
    phase: "Phase 8",
    title: "Retail & Wholesale",
    icon: "🏪",
    color: "#4AAF82",
    duration: "Months 6–18",
    steps: [
      {
        title: "Independent Pharmacy Outreach",
        detail: "Start local. Walk into independent pharmacies with samples and a sell sheet (one-page PDF: product, price, margins, packaging). Offer consignment or net-30 terms. Aim for 10–20 indie pharmacy accounts in Year 1.",
      },
      {
        title: "Gym & Fitness Center Wholesale",
        detail: "Pitch to gym front desks and pro shops. Create a wholesale price list (typically 50% off MSRP). Bundle with branded display stands for counter placement. Target regional gym chains before national ones.",
      },
      {
        title: "Prepare a Retail-Ready Sell Sheet",
        detail: "One-pager for buyers: product images, UPC barcode, MSRP, wholesale price, MOQ, case pack size, lead time, and your contact info. This is your calling card for every retail conversation.",
      },
      {
        title: "Target Chain Retail (CVS, Walmart, Target)",
        detail: "Use the RangeMe platform to list your product for buyer discovery. Attend trade shows like Natural Products Expo or ECRM pharmacy shows. Have 6+ months of sales data and reviews before approaching major chains.",
      },
      {
        title: "Trade Show Strategy",
        detail: "Exhibit at 1–2 targeted trade shows in Year 2. Medtrade (medical/pharmacy), ISSA Fitness Expo, or NY NOW gift/lifestyle show. Budget $3,000–$8,000 per show. Bring 100+ samples and a pre-booked meeting list.",
      },
    ],
  },
  {
    id: 9,
    phase: "Phase 9",
    title: "Operations & Scaling",
    icon: "📈",
    color: "#C87DB8",
    duration: "Months 8–24",
    steps: [
      {
        title: "Set Up a 3PL (Third-Party Logistics)",
        detail: "Once volume exceeds what you can ship from home, use a 3PL like ShipBob, Whiplash, or Fulfillment by Amazon (FBA). They receive inventory, store it, and ship orders automatically. FBA also boosts your Amazon ranking.",
      },
      {
        title: "Inventory Management",
        detail: "Use inventory software like Cin7 or Inventory Planner. Set reorder points to avoid stockouts. Calculate your reorder lead time: if manufacturer takes 8 weeks, reorder when you have 10+ weeks of stock left.",
      },
      {
        title: "Customer Service System",
        detail: "Use Gorgias or Zendesk for support tickets. Write templates for the 10 most common questions. Set a 24-hour response policy. A single bad review from slow support can hurt your Amazon ranking for months.",
      },
      {
        title: "Accounting & Taxes",
        detail: "Use QuickBooks or Xero from day one. Hire a CPA who specializes in product businesses. Track COGS, gross margin, operating expenses, and cash flow monthly. Understand sales tax nexus if you sell in multiple states.",
      },
      {
        title: "Product Line Expansion",
        detail: "After 6 months of data, consider: color variants, a weekly pill organizer version, a kids' vitamin dispenser, or a travel pack of 3. Use customer feedback and Amazon review mining to decide what to build next.",
      },
      {
        title: "Build Your Team",
        detail: "First hire: a part-time VA for customer service and order management. Second: a marketing contractor. Third: an operations manager. Don't hire full-time until you can sustain 3–6 months of their salary in cash.",
      },
    ],
  },
];

export default function PillDispenserRoadmap() {
  const [openPhase, setOpenPhase] = useState(null);
  const [openStep, setOpenStep] = useState(null);

  const togglePhase = (id) => {
    setOpenPhase(openPhase === id ? null : id);
    setOpenStep(null);
  };

  const toggleStep = (key) => {
    setOpenStep(openStep === key ? null : key);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0F0E0C",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#E8E0D0",
      padding: "40px 20px",
    }}>
      {/* Header */}
      <div style={{ maxWidth: 760, margin: "0 auto 48px" }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 12,
        }}>
          <div style={{
            width: 36,
            height: 2,
            background: "#C8A96E",
          }} />
          <span style={{
            fontSize: 11,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#C8A96E",
            fontFamily: "'Georgia', serif",
          }}>Product Launch Blueprint</span>
        </div>

        <h1 style={{
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: 400,
          lineHeight: 1.15,
          margin: "0 0 16px",
          color: "#F5EDD8",
          letterSpacing: "-0.02em",
        }}>
          Single-Pill Handheld<br />
          <span style={{ color: "#C8A96E" }}>Dispenser Roadmap</span>
        </h1>

        <p style={{
          fontSize: 16,
          lineHeight: 1.7,
          color: "#A89880",
          maxWidth: 540,
          margin: 0,
        }}>
          A complete, phase-by-phase guide from prototype to retail shelves —
          covering engineering, business plan, legal, manufacturing, branding, and scale.
        </p>

        {/* Progress bar summary */}
        <div style={{
          display: "flex",
          gap: 4,
          marginTop: 28,
          flexWrap: "wrap",
        }}>
          {phases.map(p => (
            <div
              key={p.id}
              onClick={() => togglePhase(p.id)}
              style={{
                height: 4,
                flex: 1,
                minWidth: 24,
                background: openPhase === p.id ? p.color : "#2A2820",
                borderRadius: 2,
                cursor: "pointer",
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>
      </div>

      {/* Phases */}
      <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
        {phases.map((phase) => {
          const isOpen = openPhase === phase.id;
          return (
            <div
              key={phase.id}
              style={{
                background: isOpen ? "#1A1814" : "#141210",
                border: `1px solid ${isOpen ? phase.color + "55" : "#252218"}`,
                borderRadius: 8,
                overflow: "hidden",
                transition: "border-color 0.3s, background 0.3s",
              }}
            >
              {/* Phase Header */}
              <div
                onClick={() => togglePhase(phase.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "20px 24px",
                  cursor: "pointer",
                  userSelect: "none",
                }}
              >
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 8,
                  background: phase.color + "18",
                  border: `1px solid ${phase.color}44`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  flexShrink: 0,
                }}>
                  {phase.icon}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: 11,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: phase.color,
                    marginBottom: 3,
                  }}>
                    {phase.phase} · {phase.duration}
                  </div>
                  <div style={{
                    fontSize: 18,
                    fontWeight: 400,
                    color: "#F0E8D8",
                    letterSpacing: "-0.01em",
                  }}>
                    {phase.title}
                  </div>
                </div>

                <div style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  border: `1px solid ${phase.color}44`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: phase.color,
                  fontSize: 14,
                  flexShrink: 0,
                  transition: "transform 0.3s",
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}>
                  ▾
                </div>
              </div>

              {/* Steps */}
              {isOpen && (
                <div style={{ padding: "0 24px 20px" }}>
                  <div style={{
                    width: "100%",
                    height: 1,
                    background: phase.color + "22",
                    marginBottom: 16,
                  }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {phase.steps.map((step, idx) => {
                      const key = `${phase.id}-${idx}`;
                      const stepOpen = openStep === key;
                      return (
                        <div
                          key={idx}
                          style={{
                            background: stepOpen ? "#0F0E0C" : "#18160F",
                            border: `1px solid ${stepOpen ? phase.color + "44" : "#201E14"}`,
                            borderRadius: 6,
                            overflow: "hidden",
                            transition: "border-color 0.2s",
                          }}
                        >
                          <div
                            onClick={() => toggleStep(key)}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 12,
                              padding: "14px 16px",
                              cursor: "pointer",
                              userSelect: "none",
                            }}
                          >
                            <div style={{
                              width: 22,
                              height: 22,
                              borderRadius: "50%",
                              background: phase.color + "22",
                              border: `1px solid ${phase.color}55`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 10,
                              color: phase.color,
                              fontFamily: "monospace",
                              flexShrink: 0,
                              fontWeight: 600,
                            }}>
                              {String(idx + 1).padStart(2, "0")}
                            </div>
                            <span style={{
                              flex: 1,
                              fontSize: 15,
                              color: "#DDD5C0",
                              letterSpacing: "-0.005em",
                            }}>
                              {step.title}
                            </span>
                            <span style={{
                              fontSize: 11,
                              color: phase.color + "99",
                              transition: "transform 0.2s",
                              transform: stepOpen ? "rotate(90deg)" : "rotate(0deg)",
                            }}>▶</span>
                          </div>

                          {stepOpen && (
                            <div style={{
                              padding: "0 16px 16px 50px",
                              fontSize: 14,
                              lineHeight: 1.75,
                              color: "#8A8070",
                            }}>
                              {step.detail}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{
        maxWidth: 760,
        margin: "48px auto 0",
        paddingTop: 28,
        borderTop: "1px solid #252218",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
      }}>
        <span style={{ fontSize: 12, color: "#4A4438", letterSpacing: "0.1em" }}>
          SINGLE-PILL DISPENSER · FULL ROADMAP
        </span>
        <span style={{ fontSize: 12, color: "#4A4438" }}>
          {phases.reduce((a, p) => a + p.steps.length, 0)} steps across {phases.length} phases
        </span>
      </div>
    </div>
  );
}
