import { v4 as uuidv4 } from "uuid";

/**
 * analyzeFileMock - deterministic offline analyzer
 * Returns a small report object { reportId, summary, findings }
 */
export async function analyzeFileMock(filename, text) {
  const lines = (text || "").split("\n").length;
  const findings = [];

  // Large file heuristic
  if (lines > 200) {
    findings.push({
      id: uuidv4(),
      severity: "medium",
      category: "readability",
      title: `Large file: ${filename}`,
      description: "File is long; consider breaking into smaller modules or functions.",
      file: filename,
      range: { startLine: 1, endLine: Math.min(lines, 5000) },
      suggestions: ["Split into smaller modules; aim for single responsibility functions."]
    });
  }

  // Security: eval or child_process.exec usage
  if (/\beval\s*\(/.test(text) || /child_process\.exec\s*\(/.test(text)) {
    findings.push({
      id: uuidv4(),
      severity: "high",
      category: "security",
      title: "Use of eval/exec detected",
      description: "Using eval or exec can be dangerous when handling untrusted input.",
      file: filename,
      range: { startLine: 1, endLine: Math.min(lines, 200) },
      suggestions: ["Avoid eval/exec; use safer APIs or validate/sanitize inputs."]
    });
  }

  // Robustness: file IO without try/catch (simple heuristic)
  if (/fs\.readFileSync\(|fs\.writeFileSync\(/.test(text) && !/try\s*\{[\s\S]*?catch\s*\(/.test(text)) {
    findings.push({
      id: uuidv4(),
      severity: "medium",
      category: "robustness",
      title: "File IO without error handling",
      description: "Detected file IO that may not be wrapped in try/catch.",
      file: filename,
      range: { startLine: 1, endLine: Math.min(lines, 200) },
      suggestions: ["Wrap file IO in try/catch and handle errors gracefully."]
    });
  }

  const score = Math.max(40, 100 - findings.length * 10);

  return {
    reportId: uuidv4(),
    summary: { score, short: `Found ${findings.length} issues in ${filename}` },
    findings
  };
}
