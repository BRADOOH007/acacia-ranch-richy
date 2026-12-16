import fs from 'node:fs';
const config = fs.readFileSync('C:/Users/ADMIN/AppData/Roaming/xdg.config/.wrangler/config/default.toml', 'utf8');
const token = config.match(/^oauth_token\s*=\s*"([^"]+)"/m)?.[1];
const url = 'https://api.cloudflare.com/client/v4/accounts/c4b6ed220162422415048b7c8b48f496/pages/projects/acaciaranch/domains';
const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
const data = await res.json();
console.log(JSON.stringify(data.result?.find((d) => d.name === 'www.acaciaranch.co.ke') ?? data.result, null, 2));
