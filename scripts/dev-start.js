const { spawn } = require('child_process');
const http = require('http');

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, Object.assign({ shell: true, stdio: 'inherit' }, opts));
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`))));
    p.on('error', reject);
  });
}

async function main() {
  try {
    console.log('Killing any process on port 3000...');
    await run('npx', ['kill-port', '3000']);
  } catch (e) {
    console.warn('kill-port failed (may be fine):', e.message);
  }

  console.log('Building TypeScript...');
  await run('npm', ['run', 'build']);

  console.log('Starting server (detached)...');
  const child = spawn('node', ['dist/server.js'], { detached: true, stdio: 'ignore', shell: true });
  child.unref();

  const check = (path) => new Promise((res) => {
    const req = http.get({ hostname: 'localhost', port: 3000, path, timeout: 3000 }, (r) => {
      let data = '';
      r.on('data', (c) => (data += c));
      r.on('end', () => res({ status: r.statusCode, body: data }));
    });
    req.on('error', (e) => res({ error: e.message }));
    req.on('timeout', () => { req.destroy(); res({ error: 'timeout' }); });
  });

  console.log('Waiting a moment for server to boot...');
  await new Promise((s) => setTimeout(s, 800));

  for (const p of ['/', '/api/card-sandbox', '/api/card/test-id']) {
    const r = await check(p);
    console.log('CHECK', p, r.status || r.error);
  }

  console.log('Server started detached. Use `npm run stop-server` to kill port 3000 if needed.');
}

main().catch((err) => { console.error(err); process.exit(1); });
