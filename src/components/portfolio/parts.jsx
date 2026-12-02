/* eslint-disable @next/next/no-img-element -- slots are sized by animated parents */
import {
  PiCertificateDuotone,
  PiImageDuotone,
  PiMedalDuotone,
} from "react-icons/pi";

export const SERIF = "var(--font-fraunces), Georgia, serif";
export const SANS = "var(--font-ibm-plex-sans), system-ui, sans-serif";
export const DISPLAY = "var(--font-anton), Impact, sans-serif";

export function PhotoSlot({
  src,
  alt = "",
  label = "Photo coming soon",
  radius = 16,
}) {
  const box = {
    width: "100%",
    height: "100%",
    borderRadius: radius,
    overflow: "hidden",
  };
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        style={{ ...box, display: "block", objectFit: "cover" }}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={label}
      style={{
        ...box,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        background: "rgba(0, 0, 104, 0.1)",
        color: "rgba(0, 0, 104, 0.6)",
        fontFamily: SANS,
        fontSize: 13,
        textAlign: "center",
      }}
    >
      <PiImageDuotone size={26} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function CertificateFace({ cert, number, sizes = {} }) {
  const z = {
    icon: 30,
    xs: 11,
    sm: 12,
    md: 13,
    h3: "clamp(16px, 2vw, 22px)",
    gap: 8,
    pad: "20px 28px",
    ...sizes,
  };
  const frame = {
    display: "flex",
    height: "100%",
    boxSizing: "border-box",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    gap: z.gap,
    padding: z.pad,
    border: "1.5px solid var(--gold)",
    outline: "1px solid rgba(198, 161, 91, 0.5)",
    outlineOffset: -6,
    borderRadius: 3,
    textAlign: "center",
  };
  const kicker = {
    fontSize: z.xs,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    margin: 0,
  };
  const heading = {
    fontFamily: SERIF,
    fontSize: z.h3,
    lineHeight: 1.2,
    fontWeight: 600,
    margin: 0,
    textWrap: "balance",
  };
  if (cert.ph) {
    return (
      <div style={frame}>
        <PiCertificateDuotone
          size={z.icon}
          color="rgba(198, 161, 91, 0.7)"
          aria-hidden="true"
        />
        <p style={{ ...kicker, color: "rgba(0, 0, 104, 0.5)" }}>Coming soon</p>
        <h3 style={{ ...heading, color: "rgba(0, 0, 104, 0.45)" }}>
          Certificate {number}
        </h3>
      </div>
    );
  }
  return (
    <div style={frame}>
      <PiMedalDuotone size={z.icon} color="var(--gold)" aria-hidden="true" />
      <p style={{ ...kicker, color: "rgba(0, 0, 104, 0.65)" }}>
        Certificate of Completion
      </p>
      <h3 style={heading}>{cert.title}</h3>
      <p style={{ fontSize: z.md, margin: 0 }}>{cert.issuer}</p>
      <p style={{ fontSize: z.sm, color: "rgba(0, 0, 104, 0.7)", margin: 0 }}>
        {cert.date}
      </p>
      {cert.extra && (
        <p style={{ fontSize: z.xs, color: "rgba(0, 0, 104, 0.6)", margin: 0 }}>
          {cert.extra}
        </p>
      )}
      {cert.href && (
        <a
          href={cert.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: z.sm,
            fontWeight: 500,
            color: "var(--navy)",
            textDecoration: "underline",
            marginTop: 2,
          }}
        >
          View Credential
        </a>
      )}
    </div>
  );
}

const corner = (position, size) => ({
  position: "absolute",
  pointerEvents: "none",
  ...position,
  width: size.w,
  height: size.h,
});

const ink = "var(--navy)";

/** The double-ruled corner ornaments shared by endorsement cards and the form. */
export function CardCorners() {
  return (
    <>
      <div
        style={{
          ...corner({ top: 10, right: 10 }, { w: "50%", h: "50%" }),
          borderTop: `3px solid ${ink}`,
          borderRight: `3px solid ${ink}`,
        }}
      />
      <div
        style={{
          ...corner(
            { top: 17, right: 17 },
            { w: "calc(50% - 7px)", h: "calc(50% - 7px)" }
          ),
          borderTop: `1px solid ${ink}`,
          borderRight: `1px solid ${ink}`,
        }}
      />
      <div
        style={{
          ...corner({ bottom: 10, left: 10 }, { w: "50%", h: "50%" }),
          borderBottom: `3px solid ${ink}`,
          borderLeft: `3px solid ${ink}`,
        }}
      />
      <div
        style={{
          ...corner(
            { bottom: 17, left: 17 },
            { w: "calc(50% - 7px)", h: "calc(50% - 7px)" }
          ),
          borderBottom: `1px solid ${ink}`,
          borderLeft: `1px solid ${ink}`,
        }}
      />
    </>
  );
}

/** A rating as five filled or empty stars. */
export function starsFor(rating) {
  return rating ? "★".repeat(rating) + "☆".repeat(5 - rating) : "";
}

/** Front of an endorsement card. With no quote it renders as a blank card. */
export function EndorsementFace({
  endorsement,
  stars,
  ratingLabel,
  quoteSize = 21,
  sweep = false,
  cta = null,
  style = {},
}) {
  const { quote, name, role } = endorsement;
  return (
    <div
      aria-hidden={quote || cta ? undefined : true}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: 20,
        minHeight: 300,
        padding: "44px 44px 40px",
        boxSizing: "border-box",
        background: "#FBF8F0",
        overflowWrap: "anywhere",
        ...style,
      }}
    >
      <CardCorners />
      {sweep && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-20%",
              bottom: "-20%",
              left: "-60%",
              width: "60%",
              background:
                "linear-gradient(100deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0))",
              transform: "translateX(var(--sx, 0%)) skewX(-12deg)",
            }}
          />
        </div>
      )}
      {cta}
      {!cta && stars && (
        <div
          aria-label={ratingLabel}
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 4,
            fontSize: 18,
            lineHeight: 1,
            color: ink,
          }}
        >
          {stars}
        </div>
      )}
      {!cta && quote && (
        <p
          style={{
            fontFamily: SERIF,
            fontSize: quoteSize,
            lineHeight: 1.45,
            letterSpacing: "-0.01em",
            color: ink,
            margin: 0,
            textWrap: "pretty",
          }}
        >
          “{quote}”
        </p>
      )}
      {!cta && (name || role) && (
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span
            style={{
              fontFamily: SANS,
              fontSize: 15,
              fontWeight: 600,
              color: ink,
            }}
          >
            {name}
          </span>
          <span style={{ fontFamily: SANS, fontSize: 14, color: ink }}>
            {role}
          </span>
        </div>
      )}
    </div>
  );
}
