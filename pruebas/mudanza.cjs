// Comprueba que quien usaba la dirección antigua acaba en la nueva con su perfil, su avance y sus audios.
const fs = require('fs'), { execSync } = require('child_process'), { abre } = require('./robot.cjs'); const R = '/tmp/mud';
(async () => {
  execSync(`rm -rf ${R}; mkdir -p ${R}/cantiere ${R}/puente; cp -r /home/claude/cantiere-repo/puente ${R}/cantiere/puente; cp -r /home/claude/puente/dist/. ${R}/puente/`);
  const B = 'http://localhost:8172/', srv = require('child_process').spawn('python3', ['-m', 'http.server', '8172', '--directory', R], { stdio: 'ignore' }); await new Promise((r) => setTimeout(r, 900));
  const r = await abre({ url: B + 'cantiere/puente/?sw=1' }), { p } = r; await p.fill('#nom', 'Vinny'); await p.click('form .pri'); await p.waitForTimeout(300); await p.click('[data-a=cero]'); await p.waitForSelector('#ses:not([hidden])'); await r.sesion({}); await p.click('#sesV'); await p.waitForTimeout(2500);
  await p.reload(); await p.waitForSelector('#cab h1'); await p.waitForTimeout(800);
  const mira = () => p.evaluate(async () => { const e = await import('./js/estado.js'), k = {}; for (const n of await caches.keys()) k[n] = (await (await caches.open(n)).keys()).map((x) => new URL(x.url).pathname).reduce((a, x) => { const d = x.startsWith('/cantiere/') ? 'viejo' : 'nuevo'; a[d] = (a[d] || 0) + 1; return a; }, {}); return { url: location.href, nombre: e.yo().nombre || e.yo().n, lecciones: Object.keys(e.yo().lec.sv).length, cartas: Object.keys(e.yo().cartas.sv).length, control: !!navigator.serviceWorker.controller, regs: (await navigator.serviceWorker.getRegistrations()).map((x) => x.scope), k }; });
  console.log('antes', JSON.stringify(await mira()));
  // se muda: en la dirección antigua queda solo el aviso
  execSync(`rm -rf ${R}/cantiere/puente; mkdir ${R}/cantiere/puente; cp /home/claude/puente/mudanza/* ${R}/cantiere/puente/`);
  await p.goto(B + 'cantiere/puente/?sw=1#/curso').catch(() => {}); let i = 0; while (i++ < 40 && !/^http:\/\/localhost:8172\/puente\//.test(p.url())) await p.waitForTimeout(250); console.log('pasos', i, p.url()); await p.waitForSelector('#cab h1'); await p.waitForTimeout(7500);
  console.log('después', JSON.stringify(await mira())); await r.foto('50-mudanza');
  const q = await r.cx.newPage(); await q.goto(B + 'cantiere/puente/?sw=1#/diccionario'); await q.waitForTimeout(1500); console.log('segunda visita', q.url());
  console.log('fallos', r.fallos); srv.kill(); await r.cierra();
})().catch((e) => { console.error(e); process.exit(1); });
