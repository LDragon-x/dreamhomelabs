// The four firs are drawn in the 1817 × 866 coordinate space of the island.
globalThis.drawFirs = function drawFirs(ctx, day) {
  let seed = 0;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const palette = day
    ? ['#103c2e','#164f34','#22613a','#34773e','#5c932e','#90b533','#c2d747','#e9eb80','#fff9c8']
    : ['#031619','#042423','#083833','#105449','#1f816a','#4eb393','#8ddbb0','#b8f0cb','#eaffda'];

  // Each ring has its own height, spreads on either side, and droop at the tips.
  const rings = [
    [5,6,5,8], [14,10,11,10], [21,18,16,12], [31,24,22,16],
    [43,19,27,20], [56,42,46,26], [75,35,32,28], [86,57,43,37],
    [104,51,67,36], [125,42,50,35], [134,74,57,39], [143,65,84,50],
    [164,57,74,38], [185,49,57,47], [192,82,90,56], [211,69,99,55]
  ];

  function fir(cx, ground, height, width, initialSeed) {
    seed = initialSeed;
    const s = height / 325, w = width / 100, size = Math.sqrt(s);
    const top = ground - height;
    const trunk = 4.6 * w;
    const highlight = day ? '#fff897' : '#efffcd';
    const lean = (rand() - 0.57) * 3.2 * w;
    const axis = y => cx + (lean + .85 * Math.sin(y * .043) * w) * (1 - y / 325);
    function dot(x, y, d) {
      ctx.fillRect(x - d * .5, y - d * .5, d, d);
    }

    // Wood catches light on its left side, mostly below the last bough.
    const bark = ctx.createLinearGradient(cx - trunk, 0, cx + trunk, 0);
    const shades = day ? ['#704215','#e4a546','#90652f','#3b3319','#62462b']
                       : ['#345343','#bcad66','#223b32','#092521','#8c945d'];
    shades.forEach((color, i) => bark.addColorStop(i * .25, color));
    ctx.fillStyle = bark;
    ctx.globalAlpha = day ? .98 : .54;
    ctx.beginPath();
    ctx.moveTo(cx - trunk * 1.2, ground);
    ctx.lineTo(axis(214) - trunk * .66, top + 214 * s);
    ctx.lineTo(axis(0), top);
    ctx.lineTo(axis(214) + trunk * .68, top + 214 * s);
    ctx.lineTo(cx + trunk * 1.06, ground);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = highlight;
    for (let j = 0; j < 132 * size; j++) {
      const u = rand(), v = rand() < .7 ? -.83 : .83;
      ctx.globalAlpha = .26 + rand() * .58;
      dot(cx + (v + (rand() - .5) * .55) * trunk * (1 - .4 * u),
          ground - u * height * .245, (.4 + rand() * 1.12) * size);
    }

    // Draw a fan of fine sprays along a slightly sagging, upturned branch.
    function bough(y, spread, drop, depth, side) {
      const x0 = axis(y), y0 = top + y * s;
      const dx = spread * side * w, dy = s * drop;
      const len = Math.hypot(dx, dy);
      const sag = dy * (.36 + rand() * .44);
      const turn = (rand() - .5) * 7 * size;
      const thick = Math.min(9.5 * size, len * .145) * (.65 + .48 * depth);
      const x = t => x0 + dx * t + turn * t * (1 - t);
      const h = t => y0 + t * (dy + sag * (1 - t)) - sag * .19 * t ** 7;
      const left = side === -1;
      const light = (left ? 1 : 0) + (depth > .58 ? 1 : 0) + (y < 50 ? 1 : 0);
      const base = Math.min(4, light + (rand() > .7 ? 1 : 0) + (day && left ? 1 : 0));
      const n = Math.max(3, Math.floor(len / (3.25 * size)));
      // A tapered underside ties each cluster together in sunlight. At night
      // only a faint spine remains behind the point cloud.
      ctx.globalAlpha = day ? .94 : .6;
      ctx.fillStyle = palette[Math.max(0, base - 1)];
      ctx.beginPath();
      ctx.moveTo(x0, y0 - thick * .3);
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        ctx.lineTo(x(t), h(t) - (1 - t) * thick * (.2 + rand() * .47));
      }
      for (let i = n - 1; i >= 0; i--) {
        const t = i / n;
        ctx.lineTo(x(t), h(t) + thick * (1 - t * t) * (.95 + .9 * rand()));
      }
      ctx.closePath();
      ctx.fill();

      // Needles hang away from the spine, with small gaps between the sprays.
      ctx.lineCap = 'round';
      for (let pass = 0; pass < 2; pass++) {
        ctx.strokeStyle = palette[base + pass + (day ? 0 : 1)];
        ctx.lineWidth = Math.max(.32, size * (day ? 1.55 - .4 * pass : .62 - .16 * pass));
        ctx.globalAlpha = day ? .96 : .6;
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const t = (i + rand() * .85) / n;
          const reach = thick * (1.14 - t * .82) * (.78 + rand() * 1.33);
          const a = x(t), b = h(t);
          const ux = side * reach * (.3 + rand() * .65);
          const uy = pass ? -reach * (.1 + rand() * .56) : reach * (.5 + rand() * .82);
          ctx.moveTo(a,b);
          ctx.quadraticCurveTo(a + ux * .7, b + uy * .3, a + ux, b + uy);
          ctx.moveTo(a + ux * .59, b + uy * .48);
          ctx.lineTo(a + ux * 1.22, b + uy * .67);
        }
        ctx.stroke();
      }

      // Stipple the lower fronds, then throw brighter glints on the crest.
      for (let k = 0; k < 3; k++) {
        const exposed = light + (day && left ? 1 : 0);
        const tone = (k === 0 ? 2 + base : k === 1 ? 4 + exposed : 6 + (left ? 1 : 0))
                    - (day && !left ? 1 : 0);
        ctx.fillStyle = palette[Math.min(8, tone)];
        ctx.globalAlpha = k === 0 ? .74 : k === 1 ? .86 : .94;
        const total = Math.ceil(n * (k === 0 ? 2.6 : k === 1 ? 1.52 : .59));
        for (let i = 0; i < total; i++) {
          const t = (i + rand()) / total;
          const scale = (1.1 - .84 * t) * thick;
          const jitter = (rand() - .5) * size;
          const a = x(t) + jitter * 2.8;
          const b = h(t) + (k === 0 ? 2.45 * rand() - .43 : k === 1 ? 1.3 * rand() - .68 : -.37 * rand()) * scale;
          const d = (.48 + .99 * rand() + (k === 2 ? .22 : 0)) * size;
          dot(a, b, d);
        }
      }
      // Upturned tips catch a last speck of light.
      ctx.fillStyle = palette[left || rand() > .55 ? 8 : 6];
      dot(x(1), h(1), (1.1 + rand()) * size);
    }

    for (let k = rings.length - 1; k >= 0; k--) {
      const [y, l, r, drop] = rings[k];
      const dy = y + (rand() - .5) * Math.min(y * .2, 6);
      const count = y > 48 ? 3 : 2;
      for (let j = 0; j < count; j++) {
        for (const side of [1, -1]) {
          const f = j === 0 ? .92 + rand() * .11 : j === 1 ? .48 + rand() * .31 : .12 + rand() * .26;
          bough(dy + (rand() - .5) * 6, (side < 0 ? l : r) * f,
                drop * (.83 + rand() * .32 + j * .09), 1 - f, side);
        }
      }
    }
    ctx.fillStyle = palette[day ? 5 : 7];
    ctx.globalAlpha = .93;
    for (let i = 0; i < 12; i++) dot(axis(i), top + s * i, 1.4 * size);

    // Small light-catching tufts where the trunk meets the moss.
    for (let i = 0; i < 42; i++) {
      const x = cx + (rand() - .5) * 39 * w;
      const y = ground + (rand() - .5) * 5 * size;
      const dx = (rand() - .5) * 7 * size;
      const dy = (.6 + rand() * 7) * size;
      ctx.lineWidth = .89 * size;
      ctx.globalAlpha = .75;
      ctx.strokeStyle = palette[Math.floor(1 + rand() * 4)];
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.lineTo(x + dx, y - dy);
      ctx.stroke();
      ctx.fillStyle = rand() > .85 ? highlight : palette[5];
      dot(x + dx, y - dy, size * (.6 + rand()));
    }
  }

  ctx.save();
  fir(976, 522, 77, 29, 7637);
  fir(1023, 510, 109, 36, 1644);
  fir(1541, 474, 193, 48, 5211);
  fir(1618, 497, 325, 100, 8425);
  ctx.restore();
};
