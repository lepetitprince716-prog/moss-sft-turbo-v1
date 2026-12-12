'use strict';

const $ = id => document.getElementById(id);
const {gallery, quality, race, diversity, summary} = MOSS;
const fixed = (n, digits = 2) => n.toFixed(digits);
const pct = (n, digits) => fixed(n * 100, digits) + '%';
const teacher = 'teacher_25st';
const turbo = 'ours_s950_8st';
const diff = 'diffsynth_8st';
const stone = 'lodestones_8st';
const bf = 'ours_s950_bf16_8st';
const int8 = 'ours_s950_int8_8st';
const models = {
  [teacher]: 'Teacher · 25', [turbo]: 'Turbo · 8', ours_s950_10st: 'Turbo · 10',
  [diff]: 'DiffSynth · 8', [stone]: 'Lodestones · 8', [bf]: 'Static BF16 · 8',
  [int8]: 'Static INT8 · 8', ours_s950_w4a8_8st: 'Turbo W4A8 · 8'
};
const four = [teacher, turbo, diff, stone];

function choices(id, labels, selected, change) {
  const group = $(id);
  group.replaceChildren();
  labels.forEach((label, index) => {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.setAttribute('aria-pressed', index === selected);
    btn.onclick = () => {
      for (const b of group.children) b.setAttribute('aria-pressed', b === btn);
      change(index);
    };
    group.append(btn);
  });
}

function table(head, rows) {
  return `<table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr><th scope="row">${row[0]}</th>${row.slice(1).map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

$('menu').onclick = () => {
  $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
};
$('nav').onclick = () => {
  $('nav').classList.remove('open');
  $('menu').setAttribute('aria-expanded', false);
};

const titles = ['Midnight storm', 'Kyoto veranda', 'Glasshouse alchemist', 'Solo for cello',
  'Tokyo jazz bar', 'Kyoto ceramicist', 'Paris in the rain', 'Matcha', 'Edinburgh bookshop',
  'Orbital garden', 'Celestial navigator', 'Winter lantern', 'Lisbon sunset', 'Alpine chalet',
  'Lighthouse lookout', 'Clockwork fencer', 'Venetian masquerade', 'The luthier'];

function disclosure(item) {
  if (item.bare) return '<span class="pill">Pure Bare</span>';
  return item.styles.map(style =>
    `<a class="pill" target="_blank" rel="noopener noreferrer" href="${style.url}">+ ${style.name} · ${style.strength} ↗</a>`).join(' ');
}

function showImage(src, title, item) {
  const light = $('light');
  const dialog = light.closest('dialog');
  light.className = item ? 'captioned' : '';
  light.innerHTML = `<img src="${src}" alt="${title}"><article><h3>${title}</h3>
    ${item ? `<div>${disclosure(item)}</div><p class="micro">${item.width} × ${item.height} · Seed ${item.seed}</p><p class="prompt"></p>` : ''}</article>`;
  if (item) light.querySelector('.prompt').textContent = item.prompt;
  $('close').onclick = () => dialog.close();
  dialog.showModal();
  dialog.scrollTop = 0;
}
function openFrame(i) {
  showImage(gallery[i].webp, titles[i], gallery[i]);
}
const pairs = [[0,4], [1,6], [3,5], [2,7]];
let pair = 0;
function turn(direction) {
  pair = (pair + direction + pairs.length) % pairs.length;
  $('pair').replaceChildren();
  pairs[pair].forEach((i, side) => {
    const btn = document.createElement('button');
    btn.className = 'photo';
    const medium = !side ? 'Anime' : [4,6].includes(i) ? '35mm' : 'Editorial';
    btn.innerHTML = `<img fetchpriority="high" src="${gallery[i].webp}" alt="${titles[i]}"><span class="micro">${medium}</span>`;
    btn.onclick = () => openFrame(i);
    $('pair').append(btn);
  });
  $('pairLabel').textContent = `Pure Bare  /  ${String(pair+1).padStart(2,'0')} of ${String(pairs.length).padStart(2,'0')}`;
}
$('prev').onclick = () => turn(-1);
$('next').onclick = () => turn(1);
turn(0);

$('fast').textContent = fixed(race[2].cold);
document.querySelector('.hardware').textContent = MOSS.hardware;
$('print').querySelector('img').src = gallery[5].webp;
const raceLabels = ['BF16 · 50 steps', 'INT8 teacher · 25', 'Turbo · 8', 'Turbo · 8 + W4A8 TE'];
let temperature = 'cold';
let animation;
function raceView(play) {
  cancelAnimationFrame(animation);
  animation = null;
  const times = race.map(r => r[temperature]);
  $('fast').textContent = fixed(race[2][temperature]);
  $('fastLabel').textContent = `Turbo · 8 steps · ${temperature === 'warm' ? 'Warm' : 'Cold'}`;
  $('tracks').innerHTML = race.map((r,i) =>
    `<div class="lane"><div>${raceLabels[i]}<small>${fixed(r.vram)} GiB</small></div>
    <div class="rail"><div style="width:${pct(times[i]/times[0])}"><i></i></div></div><output></output></div>`).join('');
  const lines = [...$('tracks').querySelectorAll('.lane')];
  const start = performance.now();
  function draw(now) {
    const elapsed = play ? (now - start) / 1000 : times[0];
    lines.forEach((line,i) => {
      line.querySelector('i').style.transform = `scaleX(${Math.min(1,elapsed/times[i])})`;
      line.querySelector('output').textContent = `${fixed(Math.min(elapsed,times[i]))} s`;
    });
    $('print').style.setProperty('--reveal', pct(Math.floor(8 * Math.min(1,elapsed/times[2]))/8));
    if (elapsed < times[0]) {
      animation = requestAnimationFrame(draw);
      $('replay').textContent = 'Finish race →';
    } else {
      animation = null;
      $('replay').textContent = play ? 'Replay ↻' : 'Start race ↗';
    }
  }
  draw(start);
}
choices('temps', ['Cold','Warm'], 0, i => {
  temperature = i ? 'warm' : 'cold';
  raceView(Boolean(animation));
});
$('play').onclick = () => {
  $('speed').scrollIntoView({block:'center',behavior:'instant'});
  raceView(true);
};
$('replay').onclick = () => raceView(!animation);
raceView(false);

const cases = [
  ['p19_unseen_niji_observatory','P19 · Niji v2', 'The observatory uses Niji Sweet Spot v2. Compare the eye behind the brass rings and the shape of the blue crystal.', [0.48, 0.34]],
  ['p12_photo_editorial_jazz','P12 · 35mm jazz', 'At the jazz bar, compare the fingers around the glass and the grain in the shadows.', [0.56, 0.68]],
  ['p01_portrait_amber_library','P01 · Amber library', 'The teacher holds a closed book next to an open one. The open book disappears in the DiffSynth image.', [0.50, 0.66]],
  ['p16_typography_bookshop_sign','P16 · Street type', 'Compare the lettering above the door and the reflections on the wet street.', [0.50, 0.28]],
  ['p06_barefoot_veranda','P06 · Barefoot veranda', 'The feet sit close to the bottom of the frame. Compare the toes against the grain of the wood.', [0.50, 0.86]]
];
const comparison = (scene, model) => `assets/img/compare/${cases[scene][0]}__${model}.webp`;
const measures = {dinov2_cls_cos:'DINOv2', siglip2_img_cos:'SigLIP-2 image', siglip2_txt_cos:'SigLIP-2 text',
  oklab_dL:'OKLab dL', oklab_delta_E:'OKLab ΔE', laplacian_ratio:'Laplacian ratio',ssim:'SSIM',
  psnr_db:'PSNR (dB)',oklab_abs_dL:'Absolute dL',chroma_ratio:'Chroma ratio',pixel_rmse:'Pixel RMSE'};
const score = (k,n) => (k === 'oklab_dL' && n > 0 ? '+' : '') + fixed(n,4);
let scene = 0;
let count = 4;
let chosen = four.slice();
let zoom = false;
function magnify(x,y) {
  for (const glass of $('inspector').querySelectorAll('.glass')) {
    glass.style.setProperty('--x',pct(x));
    glass.style.setProperty('--y',pct(y));
  }
}
function inspect() {
  const panel = $('inspector');
  panel.className = count === 4 ? 'quad' : 'duo';
  panel.replaceChildren();
  chosen.slice(0,count).forEach((key,i) => {
    const fig = document.createElement('figure');
    const url = comparison(scene,key);
    fig.innerHTML = `<select aria-label="Model ${i+1} (steps)">${Object.keys(models).slice(0,7).map(k =>
      `<option value="${k}" ${key===k?'selected':''}>${models[k]}</option>`).join('')}</select>
      <button class="photo" aria-label="Enlarge ${models[key]}"><img src="${url}" alt="${cases[scene][1]}, ${models[key]}">
      <i class="glass" style="background-image:url('${url}')"></i></button><div class="micro">N = ${MOSS.n} · Mean</div>
      <dl>${Object.keys(measures).slice(0,6).map(k => `<dt>${measures[k]}</dt><dd>${score(k,quality[key][k].mean)}</dd>`).join('')}</dl>`;
    const menu = fig.querySelector('select');
    menu.onchange = () => {
      chosen[i] = menu.value;
      inspect();
      panel.querySelectorAll('select')[i].focus();
    };
    const frame = fig.querySelector('button');
    frame.onclick = event => {
      if (!zoom || event.detail === 0) showImage(url, `${cases[scene][1]} / ${models[key]}`);
    };
    frame.onpointermove = frame.onpointerdown = e => {
      if (!zoom) return;
      const b = frame.getBoundingClientRect();
      const limit = n => Math.min(1, Math.max(0, n));
      magnify(limit((e.clientX-b.left)/b.width),limit((e.clientY-b.top)/b.height));
    };
    panel.append(fig);
  });
  panel.classList.toggle('zoom',zoom);
  $('observation').textContent = cases[scene][2];
  const [fx, fy] = cases[scene][3];
  magnify(fx, fy);
}
choices('cases',cases.map(c=>c[1]),0,i=>{scene=i; inspect()});
choices('views',['Four images','Two images'],0,i=>{count=i?2:4;inspect()});
$('loupe').onclick = () => {
  zoom = !zoom;
  $('loupe').setAttribute('aria-pressed',zoom);
  $('inspector').classList.toggle('zoom',zoom);
};
inspect();
function metrics(i) {
  const k = Object.keys(measures)[i];
  $('scores').innerHTML = table(['Model · steps','Mean','95% low','95% high'],Object.keys(models).map(m=>{
    const s = quality[m][k];
    return [models[m], ...[s.mean,s.ci95_low,s.ci95_high].map(n=>score(k,n))];
  }));
}
$('metrics').innerHTML = `<p>${MOSS.n} prompts, ${MOSS.bootstrap.toLocaleString('en-US')} bootstrap resamples. Image similarity uses the 25-step teacher as reference. Positive dL means brighter. A Laplacian ratio near one means similar edge energy, which can include noise.</p>
  <div class="tabs" id="measure"></div><div id="scores"></div>`;
choices('measure',Object.values(measures),0,metrics);
metrics(0);

const mean = key => summary[key].mean;
$('signal').textContent = `Across ${summary.n_quantized_projections} quantized projections, the LoRA update averages ${pct(mean('rel_delta_l2'),3)} of the weight norm. INT8 rounding error averages ${fixed(mean('quant_to_delta_ratio'))}× the update, taking the ratio at each projection first.`;
$('erasure').textContent = `After rotation, ${pct(mean('sub_half_lsb_frac'))} of updates fall below half an INT8 step. ${pct(mean('exact_int8_match_vs_official'))} of codes match the unmodified INT8 base (weight cosine ${fixed(mean('int8_weight_cos_vs_official'),6)}). The ${pct(mean('boundary_flip_frac'))} that flip produce shot noise: the resulting change is ${fixed(mean('int8_eff_delta_over_true'))}× as large, with cosine ${fixed(mean('int8_eff_delta_cos'),3)} to the intended update.`;
$('rounding').textContent = `BF16 stochastic rounding preserves the projection along the update (${fixed(mean('bf16_sr_signal_proj'),3)}), but adds noise in other directions. The cosine falls to ${fixed(mean('bf16_sr_delta_cos'),3)}. Both static merges are comparisons only. Applying Turbo at runtime avoids this rounding step.`;
blockChart($('chart'), MOSS);
let subject = 4;
let merge = turbo;
function sample(id,url,title) {
  const el = $(id);
  el.innerHTML = `<img src="${url}" alt="${title}">`;
  el.onclick = () => showImage(url,title);
}
function precision() {
  sample('example',comparison(subject,merge),`${cases[subject][1]} / ${models[merge]}`);
  $('detail').textContent = subject === 4 ? 'Compare toe outlines near the floor in the BF16 merge.' : 'Compare color speckle on the cheek in the BF16 merge.';
}
choices('subjects',['P06 · Veranda','P12 · Jazz'],0,i=>{subject=i?1:4;precision()});
choices('merges',['Unmerged LoRA','Static BF16','Static INT8'],0,i=>{merge=[turbo,bf,int8][i];precision()});
precision();

const scenes = [[cases[0][0],'P19 · Niji v2'],['p21_unseen_realism_cafe_window','P21 · Realism'],
  ['p23_unseen_dual_niji_sharp','P23 · Niji + Sharp'],['p24_unseen_dual_realism_sharp','P24 · Realism + Sharp']];
let styleCase = 0;
let styleModel = turbo;
let applied = true;
function stacking() {
  const [slug,name] = scenes[styleCase];
  const mode = applied ? 'lora' : 'bare';
  sample('styled',`assets/img/delta/${slug}__${styleModel}__${mode}.webp`,`${name} / ${models[styleModel]} / ${applied ? '+ LoRA' : 'Bare'}`);
  const change = MOSS.response[styleModel];
  $('ratios').innerHTML = `<h3>Style response</h3><p class="fine">Δ student / Δ teacher across all four scenes. A ratio of 1 means equal change in magnitude, not identical images.</p>` +
    bars(['Pixel L1','OKLab ΔE','DINOv2','SigLIP-2'],[change.l1_ratio_vs_teacher,change.dE_ratio_vs_teacher,
      change.dino_shift_ratio_vs_teacher,change.siglip_shift_ratio_vs_teacher],2,3,'×',true);
}
choices('scenes',scenes.map(s=>s[1]),0,i=>{styleCase=i;stacking()});
choices('methods',four.map(k=>models[k]),1,i=>{styleModel=four[i];stacking()});
choices('styles',['Bare','+ LoRA'],1,i=>{applied=!!i;stacking()});
stacking();
const warm = MOSS.stacks.map(row=>row.warm_e2e_s);
$('cost').innerHTML = `<h3>Warm stacking time</h3>` + bars(['Turbo alone','+ Niji','+ Realism','+ Niji & Sharp'],warm,2,2,' s') +
  `<p class="fine">1024 × 1024, RTX 5080. Adding Niji and Sharp cost +${fixed(warm[3]-warm[0])} s warm. Cold time rose from ${fixed(MOSS.stacks[0].cold_e2e_s)} to ${fixed(MOSS.stacks[3].cold_e2e_s)} s.</p>`;
$('spread').innerHTML = `<p>DiffSynth and Lodestones retain more DINOv2 spread than eight-step Turbo. Turbo matches the teacher on SigLIP-2 and retains ${pct(diversity[turbo].rmse_ratio_vs_teacher,1)} of the pixel RMSE spread.</p>` +
  table(['Model · steps','DINOv2 ratio','SigLIP-2 spread','RMSE ratio'],[...four,'ours_s950_10st'].map(m=>{
    const d = diversity[m];
    return [models[m],fixed(d.dinov2_ratio_vs_teacher,4),fixed(d.siglip2_div,4),fixed(d.rmse_ratio_vs_teacher,4)];
  }));

function contact(filter) {
  $('grid').replaceChildren();
  gallery.forEach((item,i)=>{
    const category = !item.bare ? 3 : /anime|world/.test(item.category) ? 1 : 2;
    if (filter && category!==filter) return;
    const frame = document.createElement('figure');
    frame.innerHTML = `<button class="photo"><img width="${item.width}" height="${item.height}" src="${item.webp}" alt="${titles[i]}"></button>
      <figcaption>${titles[i]}<div>${disclosure(item)}</div></figcaption>`;
    frame.querySelector('button').onclick = () => openFrame(i);
    $('grid').append(frame);
  });
}
choices('filters',[`All ${gallery.length}`,'Pure Bare Anime','Pure Bare 35mm Photo & Typo','+ Published Civitai LoRAs'],0,contact);
contact(0);

function guide(zh) {
  const t = (en,cn) => zh ? cn : en;
  $('startHeading').textContent = t('Quickstart', '快速上手');
  $('guide').lang = zh ? 'zh-Hans' : 'en';
  const copyBtn = (val) => `<button type="button" class="copy-btn" data-copy="${val}">${t('Copy','复制')}</button>`;
  $('guide').innerHTML = `<p>${t('In ComfyUI, load MOSS Image SFT and apply the fused QKV LoRA to the model only. Keep the adapter separate from the base weights.','在 ComfyUI 中载入 MOSS Image SFT，选择合并 QKV 的 LoRA，只接模型端。推理时加载 LoRA，保留底模原始权重。')}</p>
    <ol><li>UNETLoader <small>MOSS Image SFT</small></li><li>LoraLoaderModelOnly <small>${t('Strength','强度')} 1.0</small></li>
    <li>ModelSamplingAuraFlow <small>Shift 5.0</small></li><li>Euler · Simple <small>8 ${t('steps','步')} · CFG 1.0 · SLG ${t('off','关闭')}</small></li></ol>
    <h3>${t('Unmerged LoRAs','独立加载的 LoRA')}</h3>
    ${table([t('File','文件'),t('Bytes','字节'),'SHA-256'],MOSS.files.map((file,i)=>
      [`<strong>${i?'Diffusers / PEFT':t('ComfyUI · Recommended','ComfyUI · 推荐')}</strong><div class="copy-row"><code>${file.file}</code>${copyBtn(file.file)}</div>`,
      `${file.bytes}<small>${file.size_gib} GiB</small>`,`<div class="copy-row"><code>${file.sha256}</code>${copyBtn(file.sha256)}</div>`]))}
    <p class="fine">${t('ComfyUI uses rank 256/768 block-diagonal fused QKV. The rank 256 split version has 256 adapters. Both represent the same update (RMSE 0.0).','ComfyUI 版用分块对角结构合并 QKV，秩为 256/768。分离版含 256 个秩为 256 的适配器。两者的权重增量相同，RMSE 为 0.0。')}</p>
    <h3>${t('Time by resolution','各分辨率耗时')}</h3>
    <p>${t('Cold / warm in seconds. This sweep ran separately from the speed race.','单位为秒，依次为冷启动和热运行。分辨率测试和上方计时对比分开测量。')}</p>
    ${table([t('Pixels','分辨率'),t('Teacher · 25','教师 · 25 步'),'Turbo · 8','W4A8 TE · 8'],MOSS.resolution.map(r=>[r.size,...[r.teacher,r.turbo,r.slim].map(pair=>pair.map(v=>fixed(v)).join(' / '))]))}
    <p class="fine">${MOSS.hardware}</p>`;
  for (const btn of $('guide').querySelectorAll('.copy-btn')) {
    btn.onclick = () => {
      const orig = btn.textContent;
      if (navigator.clipboard) navigator.clipboard.writeText(btn.dataset.copy).catch(() => {});
      btn.textContent = t('Copied', '已复制');
      setTimeout(() => { btn.textContent = orig; }, 1200);
    };
  }
}
choices('language',['EN','中文'],0,guide);
guide(false);
