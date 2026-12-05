// upload-to-github.cjs
// Uploads billynflex source to GitHub via Contents API
const https  = require('https');
const fs     = require('fs');
const path   = require('path');
const { execSync } = require('child_process');

const TOKEN = process.env.GH_TOKEN;
if (!TOKEN) { console.error('No GH_TOKEN'); process.exit(1); }

const OWNER   = 'Adrift0';
const REPO    = 'billynflex';
const SKIP    = new Set(['node_modules', 'dist', '.git', '_legacy']);
const REPO_DIR = path.join(__dirname);

function apiReq(method, endpoint, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = https.request({
      hostname: 'api.github.com',
      path: endpoint,
      method,
      headers: {
        'Authorization': `Bearer ${TOKEN}`,
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'billynflex-uploader',
        ...(data ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } : {})
      }
    }, res => {
      let buf = '';
      res.on('data', c => buf += c);
      res.on('end', () => {
        try { resolve({ status: res.statusCode, body: JSON.parse(buf) }); }
        catch(e) { resolve({ status: res.statusCode, body: buf }); }
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

function walk(dir, skip) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full, skip));
    else results.push(full);
  }
  return results;
}

async function main() {
  const files = walk(REPO_DIR, SKIP);
  console.log(`Uploading ${files.length} files to ${OWNER}/${REPO}...`);

  for (const fpath of files) {
    const rel = path.relative(REPO_DIR, fpath).replace(/\\/g, '/');
    const content = fs.readFileSync(fpath);
    const b64 = content.toString('base64');

    // Check if file already exists (need sha for update)
    const existing = await apiReq('GET', `/repos/${OWNER}/${REPO}/contents/${rel}`);
    const sha = existing.status === 200 ? existing.body.sha : undefined;

    const r = await apiReq('PUT', `/repos/${OWNER}/${REPO}/contents/${rel}`, {
      message: `add: ${rel}`,
      content: b64,
      ...(sha ? { sha } : {})
    });

    if (r.status === 200 || r.status === 201) {
      console.log(`  OK  ${rel}`);
    } else {
      console.error(`  ERR ${rel} — ${r.status} ${JSON.stringify(r.body).slice(0, 120)}`);
    }
  }

  // Enable GitHub Pages via Actions
  const pages = await apiReq('POST', `/repos/${OWNER}/${REPO}/pages`, {
    build_type: 'workflow'
  });
  console.log(`\nPages setup: ${pages.status} ${pages.body.html_url || pages.body.message || ''}`);

  console.log(`\nDone! Repo: https://github.com/${OWNER}/${REPO}`);
  console.log(`Live (after Actions build): https://${OWNER.toLowerCase()}.github.io/${REPO}/`);
}

main().catch(e => { console.error(e); process.exit(1); });
