import fs from 'node:fs';
import path from 'node:path';

const FORBIDDEN_PATTERNS = [
  /SUPABASE_SERVICE_ROLE_KEY/,
  /GEMINI_API_KEY/,
  /service_role/,
  /AIzaSy[0-9A-Za-z_-]{20,}/,
];

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(js|mjs|cjs|json)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const clientBuildDir = path.resolve(process.cwd(), '.next', 'static');
if (!fs.existsSync(clientBuildDir)) {
  console.log('No .next/static directory found; run build first.');
  process.exit(0);
}

const files = walk(clientBuildDir);
const hits: string[] = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  for (const pattern of FORBIDDEN_PATTERNS) {
    if (pattern.test(content)) {
      hits.push(`${file} matched ${pattern}`);
    }
  }
}

if (hits.length > 0) {
  console.error('SECURITY FAILURE: Forbidden secret pattern in client bundle:\n', hits.join('\n'));
  process.exit(1);
}

console.log(`Bundle secret scan passed across ${files.length} static client files.`);
