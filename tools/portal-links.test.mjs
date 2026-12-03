import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const ROADMAP = 'https://roadmap.xolosarmy.xyz/';
const MEMO = 'https://app.tonalli.cash/memo';
const portalPages = ['index.html', 'ecosystem/index.html'];
const footerPages = [
  'components/footer.html',
  'index.html',
  'ecosystem/index.html',
  'legal/index.html',
  'tonalli.html',
  'human-layer/index.html',
  'civilizacion-tonalli/index.html',
  'blog/index.html',
  'architecture/index.html',
  'infrastructure/index.html',
  'business-network/index.html',
  'network-constitution/index.html',
];

const read = path => readFileSync(path, 'utf8');
const count = (source, value) => source.split(value).length - 1;
const footer = html => {
  const start = html.indexOf('<footer class="site-footer">');
  const end = html.indexOf('</footer>', start);
  assert.ok(start >= 0 && end > start, 'site footer must exist');
  return html.slice(start, end + 9);
};
const header = html => {
  const start = html.indexOf('<header class="site-header">');
  if (start < 0) return '';
  const end = html.indexOf('</header>', start);
  return end > start ? html.slice(start, end + 9) : '';
};

test('portal and ecosystem expose roadmap and Tonalli Memo as matching module cards', () => {
  for (const path of portalPages) {
    const html = read(path);
    assert.equal(count(html, `href="${ROADMAP}"`), 2, `${path} roadmap module + footer`);
    assert.equal(count(html, `href="${MEMO}"`), 2, `${path} memo module + footer`);
    assert.match(html, /07 \/ TRANSPARENCIA[\s\S]*?<h3>Roadmap público<\/h3>/);
    assert.match(html, /08 \/ MEMORIA ON-CHAIN[\s\S]*?<h3>Tonalli Memo<\/h3>/);
    assert.match(html, /Ver roadmap[\s\S]*?↗/);
    assert.match(html, /Abrir Tonalli Memo[\s\S]*?↗/);
  }
});

test('shared footer surfaces stay synchronized and primary nav remains unchanged', () => {
  for (const path of footerPages) {
    const html = read(path);
    const foot = footer(html);
    assert.equal(count(foot, `href="${ROADMAP}"`), 1, `${path} roadmap footer link`);
    assert.equal(count(foot, `href="${MEMO}"`), 1, `${path} memo footer link`);
    assert.match(foot, new RegExp(`href="${ROADMAP.replaceAll('.', '\\.').replaceAll('/', '\\/')}" target="_blank" rel="noopener noreferrer"`));
    assert.match(foot, new RegExp(`href="${MEMO.replaceAll('.', '\\.').replaceAll('/', '\\/')}" target="_blank" rel="noopener noreferrer"`));
    const nav = header(html);
    if (nav) {
      assert.equal(nav.includes(ROADMAP), false, `${path} primary nav must not gain roadmap`);
      assert.equal(nav.includes(MEMO), false, `${path} primary nav must not gain Memo`);
    }
  }
});

test('module proof row reuses portal layout and collapses to one column on mobile', () => {
  const css = read('css/network.css');
  assert.match(css, /\.module-proof-grid \{[^}]*grid-column:1\/-1;[^}]*grid-template-columns:repeat\(2,minmax\(0,1fr\)\);/);
  assert.match(css, /@media \(max-width:600px\)[\s\S]*?\.module-grid,\.module-proof-grid,[\s\S]*?grid-template-columns:1fr;/);
});

test('Chief Dot retains active role and documents its observed TM1 registration', () => {
  const org = read('organizacion-agentica/index.html');
  const home = read('index.html');
  const published = JSON.parse(read('data/agent-identities.json'));
  assert.match(org, /href="#chief-dot">Chief Dot<\/a>/);
  assert.match(org, /id="chief-dot" aria-labelledby="chief-dot-title"/);
  assert.match(org, /ACTIVO desde el 2 de diciembre de 2026/);
  assert.ok(org.indexOf('id="chief-dot"') > org.indexOf('id="identidades"'));
  assert.ok(org.indexOf('id="chief-dot"') < org.indexOf('id="verificacion"'));
  assert.match(org, /Inscripción conmemorativa en Tonalli Memo/);
  assert.match(home, /Chief Dot en su función ejecutiva activa/);
  assert.equal(published.identities.length, 3);
  assert.equal(published.operationalRoles.length, 1);
  const chief = published.operationalRoles[0];
  assert.equal(chief.slug, 'chief-dot');
  assert.equal(chief.status, 'ACTIVE');
  assert.equal(chief.statusSince, '2026-12-02');
  assert.equal(chief.tm1RegistrationVerified, true);
  assert.equal(chief.txid, '9b4dfa42dcfd83ce817e520abba2f051941dcd134f208e7bb102c1eda8c3dd02');
  assert.equal(chief.registrationDate, '2026-12-02');
  assert.match(org, /9b4dfa42dcfd83ce817e520abba2f051941dcd134f208e7bb102c1eda8c3dd02/);
  assert.match(org, /Verificado y visible en el feed/);
  assert.match(org, /explorador o bloque no cotejada aquí/);
});


test('ratified organizational chart preserves authority, responsibilities and fail-closed boundaries', () => {
  const org = read('organizacion-agentica/index.html');
  const data = JSON.parse(read('data/agent-identities.json'));
  assert.match(org, /TEPOZTLI-XAN-20261202-03/);
  assert.match(org, /Fernando el 2 de diciembre de 2026 a las 18:18 CST/);
  assert.match(org, /AUTORIDAD RAÍZ · DIRECCIÓN[\s\S]*?<strong>Fernando<\/strong>/);
  const leadership = org.match(/<div class="org-leadership"[\s\S]*?<\/div>/)?.[0];
  assert.ok(leadership, 'three governance roles must be present');
  assert.equal((leadership.match(/<article class="org-leader/g) || []).length, 3);
  for (const name of ['Tlamatini','Tepoztli','Chief Dot']) {
    assert.ok(leadership.includes(name), `${name} must report under Fernando`);
  }
  assert.equal(leadership.includes('Tlacuilo'), false, 'Tlacuilo belongs to Gemini P-CU, not root governance');
  assert.match(org, /Gemini[\s\S]*?P-CU · Tlacuilo, escriba/);
  assert.match(org, /Antigravity CLI[\s\S]*?P-OP · ejecución/);
  assert.match(org, /Agente por API[\s\S]*?Por agregar/);
  assert.match(org, /ViaCGatedHarness[\s\S]*?Ed25519[\s\S]*?fail-closed/);
  assert.match(org, /sin GitHub conectado \(ruta prevista, sin fecha\)/);
  assert.match(org, /ORG-0 NO-GO/);
  assert.match(org, /Tonalli Wallet[\s\S]*?Única frontera de custodia y firma/);
  assert.match(org, /Un avance verificable al día para todo el sistema/);
  assert.match(org, /18:00, hora de Ciudad de México/);
  assert.match(org, /Primer frente prioritario: R0\.3\.3/);
  assert.match(org, /pendiente de cotejo/i);
  assert.equal(data.organization.agreementId, 'TEPOZTLI-XAN-20261202-03');
  assert.equal(data.organization.authorizationState, 'ORG-0 NO-GO');
  assert.equal(data.organization.adkSpecialists.length, 5);
  assert.equal(data.organization.capabilities[1].function, 'P-CU · Tlacuilo, escriba');
  assert.equal(data.organization.dailyVerifiableOutputsGoal, 1);
  assert.equal(data.operationalRoles[0].status, 'ACTIVE');
  assert.equal(data.operationalRoles[0].txid, '9b4dfa42dcfd83ce817e520abba2f051941dcd134f208e7bb102c1eda8c3dd02');
  assert.equal(data.identities.length, 3);
});
