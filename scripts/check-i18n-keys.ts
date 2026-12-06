import fs from 'node:fs';
import path from 'node:path';

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...flattenKeys(value as Record<string, unknown>, fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys;
}

const messagesDir = path.resolve(process.cwd(), 'messages');
const enPath = path.join(messagesDir, 'en.json');
const knPath = path.join(messagesDir, 'kn.json');

if (!fs.existsSync(enPath) || !fs.existsSync(knPath)) {
  console.error('Missing messages/en.json or messages/kn.json');
  process.exit(1);
}

const en = JSON.parse(fs.readFileSync(enPath, 'utf8')) as Record<string, unknown>;
const kn = JSON.parse(fs.readFileSync(knPath, 'utf8')) as Record<string, unknown>;

const enKeys = new Set(flattenKeys(en));
const knKeys = new Set(flattenKeys(kn));

const missingInKn = [...enKeys].filter((k) => !knKeys.has(k));
const extraInKn = [...knKeys].filter((k) => !enKeys.has(k));

if (missingInKn.length > 0) {
  console.error('Keys missing in messages/kn.json:', missingInKn);
  process.exit(1);
}

if (extraInKn.length > 0) {
  console.warn('Extra keys in messages/kn.json (not in en.json):', extraInKn);
}

console.log(`i18n key parity passed: ${enKeys.size} keys verified in en.json and kn.json.`);
