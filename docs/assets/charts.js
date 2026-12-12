'use strict';

function bars(names, values, max, digits, unit, reference = false) {
  return values.map((value,i) => `<div class="bar">
    <span>${names[i]}</span><div class="rail ${reference?'reference':''}">
    <i style="width:${value/max*100}%"></i></div><output>${value.toFixed(digits)}${unit}</output></div>`).join('');
}

function blockChart(container, data) {
  const series = [
    ['int8_err_pct','int8_rel_quant_err','INT8 error','#c43c21'],
    ['bf16_sr_err_pct','bf16_sr_rel_err','BF16 error','#28589c'],
    ['rel_delta_l2_pct','rel_delta_l2','LoRA update','#202021']
  ];
  const rows = data.blocks;
  const stats = data.summary;
  const x = i => 45 + 860 * i / (rows.length - 1);
  const y = value => 245 - value*220;
  const legend = series.map(([,k,label,color]) =>
    `<span style="color:${color}">${label} <b>${(stats[k].mean*100).toFixed(3)}%</b></span>`).join('');
  const plot = series.map(([k,,,color]) =>
    `<polyline points="${rows.map((r,i)=>`${x(i)},${y(r[k])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2.6"/>
     ${rows.map((r,i)=>`<circle cx="${x(i)}" cy="${y(r[k])}" r="3.1" fill="${color}"/>`).join('')}`).join('');
  container.innerHTML = `<div class="legend">${legend}</div>
    <svg viewBox="-31 0 959 285" aria-label="Relative norms by transformer block" role="img">
      ${[0,.25,.5,.75,1].map(v=>`<text x="30" text-anchor="end" y="${y(v)+5}">${v}%</text>
      <path stroke="#cdcac2" d="M45 ${y(v)}h860"/>`).join('')}
      ${rows.map(({block},i)=>i%5===0 ? `<text x="${x(i)}" text-anchor="middle" y="275">${block}</text>`:'').join('')}
      ${plot}<path class="cursor" stroke="#605e58" stroke-dasharray="4 3" d="M0 6V245"/>
      ${rows.map(({block},i)=>`<rect data-index="${i}" x="${x(i)-10.5}" width="21" height="255" fill="transparent"><title>Block ${block}</title></rect>`).join('')}
    </svg>
    <div class="tooltip" hidden></div>
    <input type="range" min="0" max="${rows.length-1}" aria-label="Transformer block">
    <div class="readout" role="status"></div>
    <p class="fine">Relative to weight norm · ${stats.n_blocks} DiT blocks · ${stats.n_kept_boundary_bf16} boundary projections kept in BF16. Across the split adapters the mean update is ${(100*data.splitDelta).toFixed(3)}%.</p>`;
  const slider = container.querySelector('input');
  const cursor = container.querySelector('.cursor');
  const readout = container.querySelector('.readout');
  function select(i) {
    const row = rows[i];
    cursor.setAttribute('transform',`translate(${x(i)},0)`);
    slider.value = i;
    readout.innerHTML = `<strong>Block ${row.block}</strong>` +
      series.map(([key,,label,color])=>`<span style="color:${color}">${label} ${row[key].toFixed(4)}%</span>`).join('')+
      `<span>Identical codes ${row.exact_int8_match_pct.toFixed(2)}%</span>`;
  }
  const tooltip = container.querySelector('.tooltip');
  for(const region of container.querySelectorAll('rect')) {
    const i = Number(region.dataset.index);
    region.onclick = () => select(i);
    region.onpointerenter = event => {
      select(i);
      if (event.pointerType === 'touch') return;
      tooltip.textContent = `Block ${i} · ${rows[i].quant_to_delta_x}× error / update · ${rows[i].int8_shot_amp_x}× shot noise`;
      tooltip.hidden = false;
      const box = container.getBoundingClientRect();
      const left = event.clientX - box.left - tooltip.offsetWidth / 2;
      tooltip.style.left = Math.max(0, Math.min(left, box.width - tooltip.offsetWidth)) + 'px';
      tooltip.style.top = region.getBoundingClientRect().top - box.top + 'px';
    };
    region.onpointerleave = () => { tooltip.hidden = true };
  }
  slider.oninput = () => select(+slider.value);
  select(0);
}
