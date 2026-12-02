// Register of a verb: "quranic" (mainly Qur'anic / literary), "both" (everyday MSA
// and found in the Qur'an), or "msa" (MSA, not matched in the Qur'an).
// Derived from the usage note and Qur'an examples so no data file needs a new field.
const QURANIC = /Register:\s*(mainly\s+)?Qur'anic|Mostly Qur'anic|mainly (in the )?Qur'an/i;

export function getRegister(verb) {
  const usage = verb?.difficulty?.usage || verb?.usage || "";
  if (QURANIC.test(usage)) return "quranic";
  if ((verb?.quranExamples || []).some((e) => e.use === "verb")) return "both";
  return "msa";
}

export const REGISTERS = {
  quranic: { label: "Qur'anic", title: "Mainly Qur'anic or literary; the usage note gives the everyday MSA word", bg: "#fff4d6", fg: "#8a5a00", border: "#e8c060" },
  both: { label: "MSA & Qur'an", title: "Used in everyday MSA and found in the Qur'an", bg: "#e3f6ea", fg: "#17663a", border: "#8fd1a8" },
  msa: { label: "MSA", title: "Modern Standard Arabic", bg: "#e6efff", fg: "#1a4fb5", border: "#9dbcf0" },
};

export function RegisterBadge({ verb, size = 15 }) {
  const r = REGISTERS[getRegister(verb)];
  return (
    <span
      title={r.title}
      style={{
        display: "inline-block",
        background: r.bg,
        color: r.fg,
        border: `1px solid ${r.border}`,
        borderRadius: 999,
        padding: "2px 10px",
        fontSize: size,
        fontWeight: 600,
        lineHeight: 1.4,
        whiteSpace: "nowrap",
      }}
    >
      {r.label}
    </span>
  );
}
