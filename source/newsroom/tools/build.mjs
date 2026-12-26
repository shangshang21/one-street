// 打包：esbuild 合成一个文件，写进仓库根目录的 newsroom/。字体、声音、静帧本来就在那儿
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, '../../newsroom');
fs.mkdirSync(out, { recursive: true });
const r = await build({
  entryPoints: [path.join(root, 'src/main.js')], bundle: true, format: 'esm', target: ['chrome94', 'safari15.4', 'firefox100'],
  minify: true, sourcemap: false, outfile: path.join(out, 'app.js'), metafile: true, legalComments: 'linked', loader: { '.glsl': 'text' },
});
// 没有脚本的时候：九张静帧和九句话直接写进页面
const { ST } = await import('../src/stations.js');
fs.writeFileSync(path.join(out, 'index.html'), fs.readFileSync(path.join(root, 'src/index.html'), 'utf8').replace('<!--九站-->', `<div class="nojs">${ST.map((s) => `<img src="stills/${s.id}.jpg" alt="${s.alt}" loading="lazy"><p>${s.cap}</p>`).join('')}<p><a href="https://github.com/shangshang21/hotdesk">源码、怎么跑、真实案例，都在这里</a></p></div>`));
fs.copyFileSync(path.join(root, 'src/style.css'), path.join(out, 'style.css'));
for (const [k, v] of Object.entries(r.metafile.outputs)) console.log(path.basename(k), (v.bytes / 1024).toFixed(0) + ' KB');
