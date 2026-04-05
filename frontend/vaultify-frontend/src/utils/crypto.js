import CryptoJS from "crypto-js";
const KEY = import.meta.env.VITE_SECRET_KEY;

export const encrypt = (text) =>
  CryptoJS.AES.encrypt(text, KEY).toString();

export const decrypt = (cipher) => {
  try {
    const b = CryptoJS.AES.decrypt(cipher, KEY);
    return b.toString(CryptoJS.enc.Utf8) || "⚠ decryption failed";
  } catch { return "⚠ decryption failed"; }
};

export const getStrength = (p) => {
  if (!p) return null;
  const s = [/[A-Z]/.test(p), /[a-z]/.test(p), /[0-9]/.test(p), /[^A-Za-z0-9]/.test(p), p.length >= 12].filter(Boolean).length;
  if (s <= 2) return { label: "Weak",        cls: "strength-weak",   color: "#FFB8CE" };
  if (s === 3) return { label: "Fair",        cls: "strength-fair",   color: "#FFCBA4" };
  if (s === 4) return { label: "Strong",      cls: "strength-strong", color: "#98E4C4" };
  return              { label: "Very strong", cls: "strength-great",  color: "#C9B8FF" };
};