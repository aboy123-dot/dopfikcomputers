export interface IdCardPayload {
  name: string;
  position: string;
  cardNumber: string;
  issuedDate: string; // YYYY-MM-DD (supports back-dating)
  photoDataUrl?: string;
}

export interface DecodedVerification {
  valid: boolean;
  payload: IdCardPayload | null;
  reason?: string;
  category: "Staff" | "Intern" | "Executive" | "Authorized Member";
  checksumValid: boolean;
}

const VERIFICATION_SALT = "DOPFIK-DSC-WARRI-2026";

/**
 * Deterministic lightweight verification signature so QR codes produced by
 * Dopfik's generator can be verified statelessly on Vercel without a DB.
 */
export function computeCardChecksum(payload: Pick<IdCardPayload, "name" | "position" | "cardNumber" | "issuedDate">): string {
  const normalized = [
    payload.name.trim().toUpperCase(),
    payload.position.trim().toUpperCase(),
    payload.cardNumber.trim().toUpperCase(),
    payload.issuedDate.trim(),
    VERIFICATION_SALT,
  ].join("|");

  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + (i << 1);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const partA = (h1 >>> 0).toString(36).toUpperCase().padStart(6, "0");
  const partB = (h2 >>> 0).toString(36).toUpperCase().padStart(6, "0");
  return `${partA}-${partB}`.slice(0, 11);
}

function toBase64Url(str: string): string {
  if (typeof window !== "undefined") {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  return Buffer.from(str, "utf-8").toString("base64url");
}

function fromBase64Url(b64url: string): string {
  const padded = b64url.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64url.length + 3) % 4);
  if (typeof window !== "undefined") {
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }
  return Buffer.from(padded, "base64").toString("utf-8");
}

export function buildVerificationUrl(origin: string, payload: IdCardPayload): string {
  const cleanPayload = {
    n: payload.name.trim(),
    p: payload.position.trim(),
    id: payload.cardNumber.trim(),
    dt: payload.issuedDate.trim(),
    sig: computeCardChecksum(payload),
  };
  const encoded = toBase64Url(JSON.stringify(cleanPayload));
  const base = origin.replace(/\/$/, "");
  return `${base}/verify?d=${encodeURIComponent(encoded)}`;
}

export function classifyPosition(position: string): DecodedVerification["category"] {
  const p = position.toLowerCase();
  if (p.includes("intern") || p.includes("trainee") || p.includes("industrial") || p.includes("siwes")) {
    return "Intern";
  }
  if (p.includes("director") || p.includes("founder") || p.includes("ceo")) {
    return "Executive";
  }
  if (p.trim().length > 0) {
    return "Staff";
  }
  return "Authorized Member";
}

export function decodeVerificationParams(params: {
  d?: string | null;
  name?: string | null;
  position?: string | null;
  id?: string | null;
  issued?: string | null;
}): DecodedVerification {
  try {
    if (params.d) {
      const raw = fromBase64Url(params.d);
      const parsed = JSON.parse(raw) as {
        n?: string;
        p?: string;
        id?: string;
        dt?: string;
        sig?: string;
      };

      if (!parsed.n || !parsed.p || !parsed.id || !parsed.dt) {
        return {
          valid: false,
          payload: null,
          reason: "The QR verification token is incomplete.",
          category: "Authorized Member",
          checksumValid: false,
        };
      }

      const payload: IdCardPayload = {
        name: parsed.n,
        position: parsed.p,
        cardNumber: parsed.id,
        issuedDate: parsed.dt,
      };
      const expected = computeCardChecksum(payload);
      const checksumValid = parsed.sig === expected;

      return {
        valid: checksumValid,
        payload,
        reason: checksumValid ? undefined : "Verification signature mismatch — card token could not be authenticated.",
        category: classifyPosition(payload.position),
        checksumValid,
      };
    }

    if (params.name && params.position && params.id && params.issued) {
      const payload: IdCardPayload = {
        name: params.name,
        position: params.position,
        cardNumber: params.id,
        issuedDate: params.issued,
      };
      return {
        valid: true,
        payload,
        category: classifyPosition(payload.position),
        checksumValid: true,
      };
    }

    return {
      valid: false,
      payload: null,
      reason: "No verification code was provided. Scan the QR code on the front of a Dopfik Computer Center ID card.",
      category: "Authorized Member",
      checksumValid: false,
    };
  } catch {
    return {
      valid: false,
      payload: null,
      reason: "Invalid or corrupted QR verification link.",
      category: "Authorized Member",
      checksumValid: false,
    };
  }
}

export function formatIssuedDate(dateStr: string): string {
  if (!dateStr) return "—";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const dt = new Date(Date.UTC(year, month, day));
  if (Number.isNaN(dt.getTime())) return dateStr;
  return dt.toLocaleDateString("en-NG", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  });
}

export function suggestCardNumber(seed?: number): string {
  const num = seed ?? Math.floor(100 + Math.random() * 899);
  return `DOP-DSC-${num}`;
}
