const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const CASE_INSENSITIVE_ADDRESS_TOKENS = [
  "248 Chase Side",
  "N14 4PL",
  "Mount Parade",
  "Mount Pleasant",
  "EN4 9DD",
];

const EXACT_PHONE_TOKENS = [
  "020 8216 3400",
  "02082163400",
  "020 8",
  "0208",
];

// For binary PDF streams, omit the 4-digit "0208" fragment to prevent false positives on random byte runs
const PDF_PHONE_TOKENS = [
  "020 8216 3400",
  "02082163400",
  "020 8",
];

const TARGET_DIRECTORIES = [
  'app',
  'components',
  'config',
  'content',
  'lib',
  'public',
  'reports',
  'docs',
  'audits',
  'scripts',
];

const IGNORED_DIRS = new Set(['node_modules', '.next', '.git', 'tmp-studio']);

// Covers source code, structured data, AND static/exported report files (HTML, Markdown, CSV, XML, YAML, JSON-LD, PDF)
const TEXT_AND_REPORT_EXT_RE = /\.(tsx|ts|jsx|js|mjs|cjs|json|jsonld|md|mdx|txt|html|htm|xml|yaml|yml|csv|svg)$/i;
const ROOT_REPORT_EXT_RE = /\.(html|htm|md|mdx|txt|pdf|csv|jsonld|yaml|yml|xml)$/i;
const PDF_EXT_RE = /\.pdf$/i;

const ALLOWED_DISAVOWAL_FILES = new Set([
  path.join('app', 'llms.txt', 'route.ts'),
  path.join('scripts', 'verify-nap-integrity.js'),
]);

let violations = 0;
let scannedFiles = 0;
let scannedReportFiles = 0;

function isReportFile(filePath) {
  const normalized = filePath.replace(/\\/g, '/').toLowerCase();
  return (
    /(^|\/)(reports|docs|audits)\//.test(normalized) ||
    /\.(html|htm|pdf|csv|md|mdx|xml|yaml|yml)$/i.test(normalized)
  );
}

function checkTextContent(filePath, content, phoneTokens) {
  const lowerContent = content.toLowerCase();

  for (const token of CASE_INSENSITIVE_ADDRESS_TOKENS) {
    if (lowerContent.includes(token.toLowerCase())) {
      console.error(`[CRITICAL NAP VIOLATION] Legacy address token "${token}" detected in: ${filePath}`);
      violations++;
    }
  }

  for (const token of phoneTokens) {
    if (content.includes(token)) {
      console.error(`[CRITICAL NAP VIOLATION] Legacy phone token "${token}" detected in: ${filePath}`);
      violations++;
    }
  }
}

function extractPdfText(buffer) {
  const chunks = [];
  // 1) Raw printable ASCII/latin1 text outside compressed streams
  const raw = buffer.toString('latin1');
  chunks.push(raw);

  // 2) Inflate FlateDecode streams inside PDFs so compressed report text is inspected too
  const streamRe = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match;
  while ((match = streamRe.exec(raw)) !== null) {
    const streamBuf = Buffer.from(match[1], 'latin1');
    try {
      const inflated = zlib.inflateSync(streamBuf);
      chunks.push(inflated.toString('latin1'));
    } catch {
      try {
        const inflatedRaw = zlib.inflateRawSync(streamBuf);
        chunks.push(inflatedRaw.toString('latin1'));
      } catch {
        // Not a FlateDecode stream (e.g. image/font stream); raw bytes already included above
      }
    }
  }

  return chunks.join('\n');
}

function scanFile(fullPath, relativePath) {
  const normalizedRel = relativePath.split(path.sep).join(path.sep);
  if (ALLOWED_DISAVOWAL_FILES.has(normalizedRel)) return;

  if (PDF_EXT_RE.test(fullPath)) {
    scannedFiles++;
    scannedReportFiles++;
    const buf = fs.readFileSync(fullPath);
    const extracted = extractPdfText(buf);
    checkTextContent(relativePath, extracted, PDF_PHONE_TOKENS);
  } else if (TEXT_AND_REPORT_EXT_RE.test(fullPath)) {
    scannedFiles++;
    if (isReportFile(relativePath)) scannedReportFiles++;
    const content = fs.readFileSync(fullPath, 'utf8');
    checkTextContent(relativePath, content, EXACT_PHONE_TOKENS);
  }
}

function scanDirectory(baseRoot, dir) {
  const absDir = path.resolve(baseRoot, dir);
  if (!fs.existsSync(absDir)) return;
  const entries = fs.readdirSync(absDir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(absDir, entry.name);
    const relativePath = path.relative(baseRoot, fullPath);

    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) {
        scanDirectory(baseRoot, relativePath);
      }
    } else {
      scanFile(fullPath, relativePath);
    }
  }
}

function scanRootReportFiles(baseRoot) {
  const entries = fs.readdirSync(baseRoot, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (!ROOT_REPORT_EXT_RE.test(entry.name)) continue;
    const fullPath = path.join(baseRoot, entry.name);
    scanFile(fullPath, entry.name);
  }
}

function main() {
  const args = process.argv.slice(2);
  const dirFlagIdx = args.indexOf('--dir');
  const customDir = dirFlagIdx !== -1 ? args[dirFlagIdx + 1] : null;

  console.log(">>> Running NAP & Contact Number Integrity Audit (code, public assets, and report files)...");

  if (customDir) {
    const resolved = path.resolve(customDir);
    scanDirectory(resolved, '.');
  } else {
    const baseRoot = process.cwd();
    TARGET_DIRECTORIES.forEach((dir) => scanDirectory(baseRoot, dir));
    scanRootReportFiles(baseRoot);
  }

  console.log(`Scanned ${scannedFiles} file(s) (${scannedReportFiles} report/document file(s)).`);

  if (violations > 0) {
    console.error(`FAILED: ${violations} legacy data violation(s) detected. Cleanse before proceeding.`);
    process.exit(1);
  } else {
    console.log("PASSED: Repository is 100% clean. Zero legacy addresses or retired landlines found.");
    process.exit(0);
  }
}

main();
