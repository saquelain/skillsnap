import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const kidImage = "/assets/faq-boy.png";

const faqs = [
  {
    question: "Is Skillsnap suitable for my child's grade and level?",
    answer:
      "Yes. Our learning paths are personalized based on the student's class, learning speed, and understanding level.",
  },
  {
    question: "How is Skillsnap different from tuition or other learning apps?",
    answer:
      "We combine structured learning, smart practice, and mentorship to ensure real progress — not just video lectures.",
  },
  {
    question: "Will my child get downloadable notes and revision material?",
    answer:
      "Yes, every concept includes structured notes and revision-ready material your child can download anytime.",
  },
  {
    question: "How do parents track their child's progress?",
    answer:
      "Parents get real-time insights and progress reports through dedicated dashboards and regular updates.",
  },
  {
    question: "Can I switch plans or cancel anytime?",
    answer:
      "Absolutely. You can upgrade, downgrade, or cancel your plan at any time from your parent dashboard.",
  },
];

/* ─── decorative sparkle SVG ─── */
const Sparkle = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 0C14 0 16.5 11.5 14 14C11.5 16.5 0 14 0 14C0 14 11.5 11.5 14 14C16.5 16.5 14 28 14 28C14 28 11.5 16.5 14 14C16.5 11.5 28 14 28 14C28 14 16.5 16.5 14 14C11.5 11.5 14 0 14 0Z" fill="#FF6B5B"/>
  </svg>
);

/* ─── striped arc decoration (top-right) ─── */
const StripedArc = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 0C80 44.18 44.18 80 0 80" stroke="#FF6B5B" strokeWidth="3" strokeDasharray="6 4" fill="none" opacity="0.5"/>
    <path d="M80 15C80 50.90 50.90 80 15 80" stroke="#FF6B5B" strokeWidth="2" strokeDasharray="6 4" fill="none" opacity="0.35"/>
    <path d="M80 30C80 57.61 57.61 80 30 80" stroke="#FF6B5B" strokeWidth="1.5" strokeDasharray="6 4" fill="none" opacity="0.2"/>
  </svg>
);

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* ─── Responsive overrides via media query ─── */}
      <style>{`
        .faq-layout {
          flex-direction: row;
          gap: 40px;
        }
        .faq-image-wrapper {
          flex: 0 0 420px;
        }
        .faq-heading {
          font-size: 38px;
        }
        .faq-circle {
          width: 320px;
          height: 320px;
        }
        .faq-boy-img {
          max-width: 420px;
        }

        @media (max-width: 768px) {
          .faq-layout {
            flex-direction: column !important;
            gap: 32px !important;
            padding: 0 20px !important;
          }
          .faq-image-wrapper {
            flex: none !important;
            width: 100% !important;
            max-width: 360px;
            margin: 0 auto;
          }
          .faq-heading {
            font-size: 28px !important;
          }
          .faq-circle {
            width: 240px !important;
            height: 240px !important;
          }
          .faq-boy-img {
            max-width: 320px !important;
          }
          .faq-content {
            width: 100%;
          }
        }
      `}</style>

      <section
        style={{
          background: "#F5F3F0",
          width: "100%",
          padding: "80px 0",
          fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="faq-layout"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            alignItems: "center",
            position: "relative",
          }}
        >
          {/* ─── Left / Top: Boy image with circle ─── */}
          <div
            className="faq-image-wrapper"
            style={{
              position: "relative",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
            }}
          >
            {/* Decorative sparkle */}
            <div style={{ position: "absolute", top: "10px", left: "110px", zIndex: 2 }}>
              <Sparkle />
            </div>

            {/* Golden circle */}
            <div
              className="faq-circle"
              style={{
                position: "absolute",
                bottom: "0",
                left: "50%",
                transform: "translateX(-50%)",
                borderRadius: "50%",
                background: "#F2C855",
                zIndex: 0,
              }}
            />

            {/* Boy image */}
            <img
              src={kidImage}
              alt="Student with skateboard"
              className="faq-boy-img"
              style={{
                position: "relative",
                zIndex: 1,
                width: "100%",
                height: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>

          {/* ─── Right / Bottom: FAQ content ─── */}
          <div className="faq-content" style={{ flex: 1, position: "relative" }}>
            {/* Striped arc - top right */}
            <div style={{ position: "absolute", top: "-30px", right: "-20px", zIndex: 0 }}>
              <StripedArc />
            </div>

            {/* Heading area */}
            <div style={{ marginBottom: "36px", position: "relative", zIndex: 1 }}>
              <p
                style={{
                  fontFamily: "'Caveat', 'Dancing Script', cursive",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#FF6B5B",
                  margin: "0 0 4px 0",
                  letterSpacing: "0.5px",
                }}
              >
                Frequently asked questions
              </p>
              <h2
                className="faq-heading"
                style={{
                  fontWeight: 800,
                  color: "#1A1A2E",
                  margin: 0,
                  lineHeight: 1.2,
                  letterSpacing: "-0.5px",
                }}
              >
                One time in high school.
              </h2>
            </div>

            {/* FAQ Accordion */}
            <div style={{ position: "relative", zIndex: 1 }}>
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={index}
                    style={{
                      borderBottom: "1px solid #E0DEDA",
                      padding: "0",
                    }}
                  >
                    <button
                      onClick={() => toggle(index)}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "20px 0",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        textAlign: "left",
                        gap: "16px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "16px",
                          fontWeight: 500,
                          color: "#2D2D3A",
                          lineHeight: 1.5,
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {faq.question}
                      </span>

                      <span
                        style={{
                          flexShrink: 0,
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          border: isOpen ? "2px solid #FF6B5B" : "1.5px solid #C8C5C0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.25s ease",
                          background: isOpen ? "#FF6B5B" : "transparent",
                        }}
                      >
                        {isOpen ? (
                          <ChevronUp size={18} color="#fff" strokeWidth={2.5} />
                        ) : (
                          <ChevronDown size={18} color="#9B9892" strokeWidth={2} />
                        )}
                      </span>
                    </button>

                    <div
                      style={{
                        maxHeight: isOpen ? "200px" : "0px",
                        overflow: "hidden",
                        transition: "max-height 0.35s ease, opacity 0.3s ease",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <p
                        style={{
                          fontSize: "14.5px",
                          lineHeight: 1.7,
                          color: "#6B6A65",
                          margin: "0 0 18px 0",
                          paddingRight: "52px",
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}