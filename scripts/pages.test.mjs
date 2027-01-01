import test from 'node:test';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { build, listFiles, output, publicFiles } from './build-pages.mjs';

build();
const base = new URL('https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/');
const content = file => readFileSync(join(output, file), 'utf8');
const amanecho = new Map([
  ['amanecho-live.webp', [564, 796]],
  ['amanecho-history.webp', [940, 780]],
]);
const yatamori = new Map([
  ['yatamori-sample.webp', [1480, 960]],
  ['yatamori-warning.webp', [1480, 1280]],
  ['yatamori-action.webp', [960, 1020]],
]);
const reviewedWebp = new Map([...amanecho, ...yatamori]);

test('deployment contains only reviewed static runtime files', () => {
  assert.deepEqual(listFiles(output), [...publicFiles, '.nojekyll'].sort());
  for (const file of publicFiles) assert.ok(statSync(join(output, file)).size > 0);
  const size = files => files.reduce((bytes, file) => bytes + statSync(join(output, file)).size, 0);
  const samples = [...amanecho.keys()].map(name => 'assets/' + name);
  const screens = [...yatamori.keys()].map(name => 'assets/' + name);
  // Allow 3 KB for the static clock example, including responsive styles.
  assert.ok(size(publicFiles.filter(file => !samples.includes(file) && !screens.includes(file))) < 1_235_000);
  assert.ok(size(samples) < 210_000);
  assert.ok(size(['assets/yatamori-sample.webp']) < 218_000);
  assert.ok(size(['assets/yatamori-warning.webp', 'assets/yatamori-action.webp']) < 260_000);
  assert.ok(size(screens) < 460_000);
  const video = 'assets/video-documents-sample.mp4';
  assert.ok(statSync(join(output, video)).size < 110_000);
});

test('clock preview distinguishes observations, forecasts and tentative notices', () => {
  const detail = content('engineering/product-work/index.html');
  assert.ok(content('index.html').includes('product-work/#usage-clock'));
  assert.ok(detail.includes('href="#usage-clock"'));
  const preview = detail.split('<article id="usage-clock"')[1].split('</article>')[0];
  assert.match(preview, /架空例.*?日本.*?ロンドン.*?NY.*?週間枠の残り/s);
  assert.match(preview, /回復を観測.*?過去の統計.*?リセット予定.*?未確定/s);
  assert.ok(preview.includes('https://codex-reset.com/'));
});

test('links and assets resolve within the GitHub Pages project subpath', () => {
  for (const file of publicFiles.filter(file => file.endsWith('.html'))) {
    for (const [, reference] of content(file).matchAll(/(?:href|src|poster)=["']([^"']+)["']/g)) {
      if (/^https:\/\//.test(reference)) continue;
      assert.ok(!reference.startsWith('/'), `Root-relative URL in ${file}: ${reference}`);
      const target = new URL(reference, new URL(file, base));
      assert.equal(target.origin, base.origin);
      assert.ok(target.pathname.startsWith(base.pathname), `Escapes project: ${reference}`);
      const relative = decodeURIComponent(target.pathname.slice(base.pathname.length));
      const local = join(output, (!relative || relative.endsWith('/')) ? `${relative}index.html` : relative);
      assert.ok(existsSync(local), `Missing target in ${file}: ${reference}`);
      if (target.hash) {
        const id = decodeURIComponent(target.hash.slice(1));
        const ids = [...readFileSync(local, 'utf8').matchAll(/id=["']([^"']+)["']/g)].map(match => match[1]);
        assert.ok(ids.includes(id), `Missing fragment in ${file}: ${reference}`);
      }
    }
  }
});

test('existing hosted reservation and backend applications remain linked unchanged', () => {
  const index = content('index.html');
  assert.match(index, /href="https:\/\/yohaku-cafe-reservation\.sukekyu82\.chatgpt\.site"/);
  assert.match(index, /href="https:\/\/sakamoto-relay-ops\.sukekyu82\.chatgpt\.site\/"/);
  assert.match(index, /href="\.\/projects\/fx-trade-analytics\/"/);
  assert.match(index, /href="\.\/projects\/remote-job-triage-demo\/"/);
  assert.equal((index.match(/class="demo"/g) || []).length, 4);
  assert.ok(index.includes('href="./engineering/relay/"'));
});

test('published bytes contain no common secrets, local file paths or private data files', () => {
  for (const file of publicFiles) {
    if (!/\.(html|css|js|json|csv)$/.test(file)) continue;
    const text = content(file);
    assert.doesNotMatch(text, /(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-proj-[A-Za-z0-9_-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/, file);
    assert.doesNotMatch(text, /(?:C:[\\/]Users[\\/]|file:\/\/|127\.0\.0\.1|localhost:\d)/i, file);
    assert.doesNotMatch(text, /motti|モッティ|mottiyoutubeinsights|PrivateCircle|212667769\+|yousukesakamoto007@gmail/i, file);
    assert.doesNotMatch(text, /(?:raw_cache\.json|applied\.json|\.env(?:\.[A-Za-z0-9_-]+)?(?![A-Za-z0-9_])|credential\.password)/, file);
  }
});

test('demo boundaries are clear and no remote upload endpoint is introduced', () => {
  assert.match(content('index.html'), /CSVはブラウザ内で処理/);
  const jobs = content('projects/remote-job-triage-demo/index.html');
  assert.match(jobs, /匿名サンプル/);
  assert.doesNotMatch(jobs, /\bfetch\s*\(|XMLHttpRequest|navigator\.sendBeacon/);
  const app = content('projects/fx-trade-analytics/app.js');
  assert.doesNotMatch(app, /\bfetch\s*\(\s*["'`]https?:|XMLHttpRequest|navigator\.sendBeacon/);
});

test('Relay case study publishes only sanitized, dated verification evidence', () => {
  const report = JSON.parse(content('engineering/relay/verification-report.json'));
  assert.deepEqual(Object.keys(report).sort(), ['schemaVersion','generatedAt','sourceFingerprint','environment','total','passed','failed','suites','scope','exclusions'].sort());
  assert.equal(report.schemaVersion, 1);
  assert.match(report.sourceFingerprint, /^[a-f0-9]{64}$/);
  assert.ok(Number.isFinite(Date.parse(report.generatedAt)));
  assert.equal(report.passed, report.total);
  assert.equal(report.failed, 0);
  assert.equal(report.total, report.suites.reduce((sum, suite) => sum + suite.count, 0));
  assert.deepEqual(Object.keys(report.environment).sort(), ['node','sqlite']);
  assert.match(content('engineering/relay/index.html'), /本番データへの試験は実行しません/);
  assert.match(content('engineering/relay/index.html'), /原本は非公開/);
});

test('sample image formats and HTML dimensions match reviewed assets', () => {
  for (const file of publicFiles.filter(file => file.endsWith('.png'))) {
    const bytes = readFileSync(join(output, file));
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.ok(bytes.readUInt32BE(16) >= 1000);
    assert.ok(bytes.readUInt32BE(20) >= 700);
  }
  for (const file of publicFiles.filter(file => file.endsWith('.jpg'))) {
    assert.equal(readFileSync(join(output, file)).subarray(0, 3).toString('hex'), 'ffd8ff');
  }
  for (const file of ['index.html','engineering/product-work/index.html']) {
    for (const [tag] of content(file).matchAll(/<img\b[^>]*>/g)) {
      assert.match(tag, /alt="[^"]+"/);
      assert.match(tag, /width="\d+"/);
      assert.match(tag, /height="\d+"/);
    }
  }
});

test('the reviewed WebP images are standalone images with no attached metadata', () => {
  for (const [name, dimensions] of reviewedWebp) {
    const bytes = readFileSync(join(output, 'assets', name));
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    const codec = bytes.toString('ascii', 12, 16);
    assert.ok(['VP8 ', 'VP8L'].includes(codec));
    const length = bytes.readUInt32LE(16);
    assert.equal(bytes.length, 20 + length + (length % 2));
    const bits = bytes.readUInt32LE(21);
    const actual = codec === 'VP8L'
      ? [1 + (bits & 0x3fff), 1 + ((bits >>> 14) & 0x3fff)]
      : [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
    assert.deepEqual(actual, dimensions);
  }
});

test('the voice memo samples show the reviewed examples', () => {
  for (const page of ['index.html', 'engineering/product-work/index.html']) {
    const article = content(page).match(/<article id="amanecho"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.match(article, /天音帖（あまねちょう）/);
    assert.match(article, /合成音声/);
    assert.match(article, /要約/);
    assert.match(article, /質問/);
    assert.match(article, /決定事項/);
    assert.match(article, /全文/);
    for (const [name, [width, height]] of amanecho) {
      const tag = [...article.matchAll(/<img\b[^>]*>/g)].find(([tag]) => tag.includes(name))?.[0];
      assert.ok(tag?.includes(`width="${width}"`) && tag.includes(`height="${height}"`));
    }
  }
});

test('Yatamori shows a fictional example only, with no live monitor or controls', () => {
  const detail = 'engineering/product-work/index.html';
  const article = page => content(page).match(/<article id="yatamori"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  for (const page of ['index.html', detail]) {
    const text = article(page);
    assert.match(text, /八咫守（やたもり）/);
    assert.match(text, /架空/);
    assert.doesNotMatch(text, /初期版|69bbfad49b61/);
    const tags = [...text.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
    assert.equal(tags.length, yatamori.size);
    for (const [name, [width, height]] of yatamori) {
      const tag = tags.find(tag => tag.includes(name));
      assert.ok(tag?.includes(`width="${width}" height="${height}"`), name);
      assert.match(tag, /loading="lazy"/);
    }
    assert.doesNotMatch(text, /<(script|form|iframe|object|embed|button)\b|\/api\/|https?:\/\//i);
  }
  assert.match(article('index.html'), /href="\.\/engineering\/product-work\/#yatamori"/);
  assert.match(article(detail), /Mori Sync/);
  assert.match(article(detail), /模擬テスト/);
  const security = article(detail);
  for (const page of ['index.html', detail]) {
    assert.match(article(page), /不正アクセス/);
    assert.match(article(page), /Microsoft Defender/);
    assert.match(article(page), /AWS・Azureへの応用案/);
  }
  assert.match(security, /24時間ごとの再開操作は不要/);
  assert.match(security, /脅威を検出[\s\S]*結果待ち[\s\S]*隔離を確認/);
  assert.match(security, /赤い警告[\s\S]*時刻は説明用[\s\S]*10:14:00[\s\S]*10:14:08/);
  assert.match(security, /同じ検出ID/);
  assert.match(security, /処理結果を取得できない場合も、成功とは表示しません/);
  assert.match(security, /Amazon GuardDuty[\s\S]*Amazon EventBridge/);
  assert.match(security, /Microsoft Sentinel[\s\S]*プレイブック/);
  assert.match(security, /クラウド環境での動作は未検証/);
  assert.doesNotMatch(security, /\bon(?:click|load|error)\s*=|javascript:|<input\b/i);
  assert.match(content('index.html'), /<dt><a href="\.\/engineering\/product-work\/#yatamori">PCのセキュリティ監視/);
  assert.deepEqual(publicFiles.filter(f => /yatamori|sentry|izanami/i.test(f)).sort(),
    [...yatamori.keys()].map(name => 'assets/' + name).sort());
});

test('each portfolio screenshot has the same current image in both pages and enlargement links', () => {
  for (const name of ['chat-sample.jpg', 'capture-sample.png', 'mizukagami-sample.jpg', ...reviewedWebp.keys()]) {
    const bytes = readFileSync(join(output, 'assets', name));
    const revision = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
    for (const page of ['index.html', 'engineering/product-work/index.html']) {
      const references = [...content(page).matchAll(/(href|src)="([^"]+)"/g)]
        .map(([, attribute, value]) => ({ attribute, url: new URL(value, new URL(page, base)) }))
        .filter(({ url }) => url.pathname === base.pathname + 'assets/' + name);
      assert.ok(references.some(ref => ref.attribute === 'src'), `No image for ${name} in ${page}`);
      assert.ok(references.some(ref => ref.attribute === 'href'), `No enlargement link for ${name} in ${page}`);
      for (const { url } of references) {
        assert.equal(url.searchParams.get('v'), revision, `Update the screenshot revision for ${name} in ${page}`);
      }
    }
  }
});
