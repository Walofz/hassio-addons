// Auroracoin Node Manager - Home Assistant add-on (ingress)
const http = require('http'), fs = require('fs'), path = require('path');

const opt = JSON.parse(fs.readFileSync('/data/options.json', 'utf8'));
const C = { host: opt.rpc_host, port: +opt.rpc_port || 12341, user: opt.rpc_user, pass: opt.rpc_pass };
const INGRESS_IP = '172.30.32.2'; // Supervisor เท่านั้น (auth ทำโดย HA แล้ว)

const ALLOW = new Set([
  'getblockchaininfo', 'getnetworkinfo', 'listwallets', 'listwalletdir', 'createwallet', 'loadwallet',
  'unloadwallet', 'getwalletinfo', 'getbalance', 'getbalances', 'getnewaddress', 'listtransactions',
  'listreceivedbyaddress', 'sendtoaddress', 'gettransaction', 'walletpassphrase', 'walletlock',
]);

function rpc(method, params, wallet) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ jsonrpc: '1.0', id: 'web', method, params: params || [] });
    const r = http.request({
      host: C.host, port: C.port, method: 'POST',
      path: wallet ? '/wallet/' + encodeURIComponent(wallet) : '/',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        Authorization: 'Basic ' + Buffer.from(C.user + ':' + C.pass).toString('base64'),
      },
    }, resp => {
      let d = '';
      resp.on('data', c => (d += c));
      resp.on('end', () => {
        try { const j = JSON.parse(d); j.error ? reject(j.error) : resolve(j.result); }
        catch (e) { reject({ message: 'HTTP ' + resp.statusCode + ' ' + d.slice(0, 200) }); }
      });
    });
    r.setTimeout(30000, () => r.destroy(new Error('timeout')));
    r.on('error', e => reject({ message: `เชื่อมต่อ node ${C.host}:${C.port} ไม่ได้: ${e.message}` }));
    r.end(body);
  });
}

http.createServer((req, res) => {
  const ip = (req.socket.remoteAddress || '').replace('::ffff:', '');
  if (ip !== INGRESS_IP) { res.writeHead(403); return res.end('Forbidden'); }

  const url = req.url.split('?')[0];
  if (req.method === 'GET' && (url === '/' || url === '/index.html')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(fs.readFileSync(path.join(__dirname, 'index.html')));
  }
  if (req.method === 'POST' && url.endsWith('/api/rpc')) {
    if (req.headers['x-requested-with'] !== 'aurora-web') { res.writeHead(403); return res.end(); }
    let raw = '';
    req.on('data', c => { raw += c; if (raw.length > 1e5) req.destroy(); });
    req.on('end', async () => {
      const send = (obj) => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
      try {
        const { method, params, wallet } = JSON.parse(raw);
        if (!ALLOW.has(method)) return send({ error: { message: 'method not allowed: ' + method } });
        send({ result: await rpc(method, params, wallet) });
      } catch (e) { send({ error: { message: e.message || 'error', code: e.code } }); }
    });
    return;
  }
  res.writeHead(404); res.end('Not found');
}).listen(8099, '0.0.0.0', () => console.log(`Auroracoin Node Manager พร้อมใช้งาน (node RPC ${C.host}:${C.port})`));