import fs from 'node:fs';

const configPath = 'C:/Users/ADMIN/AppData/Roaming/xdg.config/.wrangler/config/default.toml';
const config = fs.readFileSync(configPath, 'utf8');
const token = config.match(/^oauth_token\s*=\s*"([^"]+)"/m)?.[1];
if (!token) throw new Error('No Wrangler OAuth token found');

const accountId = 'c4b6ed220162422415048b7c8b48f496';
const project = 'acaciaranch';
const base = `https://api.cloudflare.com/client/v4/accounts/${accountId}/pages/projects/${project}/domains`;
const action = process.argv[2] ?? 'list';
const domain = process.argv[3] ?? 'acaciaranch.co.ke';

const response = await fetch(base, {
  method: action === 'add' ? 'POST' : 'GET',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: action === 'add' ? JSON.stringify({ name: domain }) : undefined,
});

const data = await response.json();
console.log('status', response.status, 'success', data.success === true);
if (!data.success) {
  console.log('errors', (data.errors ?? []).map((e) => ({ code: e.code, message: e.message })));
  process.exit(1);
}
const rows = (data.result ?? []).map((d) => ({
  name: d.name,
  status: d.status,
  verification_status: d.verification_status,
  validation_domain: d.validation_domain,
  dns_record: d.dns_record ? `${d.dns_record.type} ${d.dns_record.name} -> ${d.dns_record.value}` : null,
}));
console.table(rows);
