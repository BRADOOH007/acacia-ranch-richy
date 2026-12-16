import fs from 'node:fs';

const config = fs.readFileSync('C:/Users/ADMIN/AppData/Roaming/xdg.config/.wrangler/config/default.toml', 'utf8');
const token = config.match(/^oauth_token\s*=\s*"([^"]+)"/m)?.[1];
if (!token) throw new Error('No Wrangler OAuth token found');
const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

const zonesRes = await fetch('https://api.cloudflare.com/client/v4/zones?name=acaciaranch.co.ke', { headers });
const zonesData = await zonesRes.json();
console.log('zones status', zonesRes.status, 'success', zonesData.success === true);
const zone = zonesData.result?.[0];
if (!zone) {
  console.log('errors', (zonesData.errors ?? []).map((e) => ({ code: e.code, message: e.message })));
  process.exit(1);
}
console.log('zone id', zone.id, 'status', zone.status, 'name_servers', zone.name_servers?.join(', '));

const recordsRes = await fetch(`https://api.cloudflare.com/client/v4/zones/${zone.id}/dns_records?per_page=100`, { headers });
const recordsData = await recordsRes.json();
console.log('records status', recordsRes.status, 'success', recordsData.success === true);
if (!recordsData.success) {
  console.log('errors', (recordsData.errors ?? []).map((e) => ({ code: e.code, message: e.message })));
}
console.table((recordsData.result ?? []).map((r) => ({
  type: r.type,
  name: r.name,
  content: r.content,
  proxied: r.proxied,
  ttl: r.ttl,
})));
