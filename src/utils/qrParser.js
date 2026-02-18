//default values for the message
const DEFAULT_SIZE = 300; // Default size in pixels
const DEFAULT_COLOR = "000000"; // Black color in hexadecimal

//clamp function for size
function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

//function for hexadecimal validation
function isHexColor(str) {
  return /^[0-9a-fA-F]{6}$/.test(str);
}

//parsing the QR arguments string
function parseQrArgs(argsString) {
  const tokens = argsString.trim().split(/\s+/).filter(Boolean);

  let size = DEFAULT_SIZE;
  let color = DEFAULT_COLOR;
  const textTokens = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token === "--size") {
      const next = tokens[i + 1];
      if (!next) {
        return { ok: false, error: "Missing value after --size" };
      }
      const value = Number.parseInt(next, 10);
      if (Number.isNaN(value)) {
        return { ok: false, error: "--size must be a number" };
      }
      size = clamp(value, 100, 1000);
      i++; //skip consumed value
      continue;
    }

    if (token === "--color") {
      const next = tokens[i + 1];
      if (!next) {
        return { ok: false, error: "Missing value after --color" };
      }
      if (!isHexColor(next)) {
        return {
          ok: false,
          error: "--color must be a valid hexadecimal color",
        };
      }
      color = next.toUpperCase();
      i++; //skip consumed value
      continue;
    }
    textTokens.push(token);
  }
  const text = textTokens.join(" ").trim();

  if (!text) {
    return { ok: false, error: "Missing text to encode" };
  }
  if (text.length > 1000) {
    return { ok: false, error: "Text too long (max 1000 chars)" };
  }
  return { ok: true, value: { text, size, color } };
}

module.exports = {
  parseQrArgs,
  DEFAULT_SIZE,
  DEFAULT_COLOR,
  clamp,
  isHexColor,
};
