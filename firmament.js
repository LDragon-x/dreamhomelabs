/* Coordinates are in the same 1817 x 866 world as the island. */
globalThis.drawFirmament = function (ctx, day, top = 0, bottom = 866) {
  ctx.save();
  const tau = Math.PI * 2;
  let seed = 0x5eabe11;
  function rand() {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 4294967296;
  }
  const scatter = () => (rand() + rand() + rand() - 1.5) * 2;
  function dot(x, y, r) {
    if (r < .67) {
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, tau);
      ctx.fill();
    }
  }
  function haze(x, y, w, h, color, opacity, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    if (angle) ctx.rotate(angle);
    ctx.scale(w, h);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(.44, color + '68');
    g.addColorStop(1, color + '00');
    ctx.globalAlpha = opacity;
    ctx.fillStyle = g;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }

  ctx.globalAlpha = 1;
  ctx.fillStyle = day ? '#faf9f2' : '#021015';
  ctx.fillRect(0, top, 1817, bottom - top);
  if (day) {
    haze(1290, 422, 685, 526, '#fffefa', .9);
    haze(1305, 535, 440, 237, '#ffebb5', .32);
  } else {
    haze(1315, 515, 704, 437, '#003942', .31);
    haze(1362, 414, 372, 227, '#235743', .17);
    haze(1508, 701, 540, 266, '#006e6e', .19, -.35);
    haze(825, 794, 582, 165, '#005858', .16, -.09);
  }

  // Soft clouds form in clusters along the same arc as the night sky.
  if (day) {
    function cirrus(x, y, w, h, slope) {
      haze(x, y, w, h, '#f1bf76', .11, slope);
      for (let i = 0; i < 23; i++) {
        const u = rand() * 1.75 - .875;
        const px = x + u * w, py = y + u * w * slope;
        const size = h * (.35 + .52 * rand()) * (1 - u * u);
        const dy = py + size * scatter() * .24;
        haze(px, dy, size * 2.4, size * .69, '#9fb1bf', .041, slope);
        haze(px, dy - size * .48, size * 1.8, size * .58, '#ffce8b', .11, slope);
        for (let k = 0; k < 7; k++) {
          const dx = scatter() * size * .7;
          const r = (.08 + rand() * .38) * size;
          haze(px + dx, dy + dx * slope - size * (.48 + .26 * scatter()),
               r * 1.6, r, '#ffefd7', .26, slope);
        }
      }
    }
    cirrus(1003, 232, 131, 31, -.09);
    cirrus(1183, 174, 173, 36, -.31);
    cirrus(1311, 112, 176, 48, -.53);
    cirrus(1377, 139, 140, 19, -.19);
    cirrus(1783, 293, 134, 31, -.28);
  } else {
    // A branching ribbon of diffuse light, dust and tiny individual stars.
    haze(1189, 156, 510, 167, '#037578', .135, -.52);
    const arm = [[838,322],[951,269],[1020,251],[1103,215],[1157,236],
                 [1152,185],[1177,152],[1227,161],[1267,136],[1300,120],
                 [1316,72],[1311,33],[1345,-2],[1380,-56],[1418,-136],[1440,-220]];
    for (let i = 0; i < 180; i++) {
      const t = rand() * (arm.length - 1);
      const a = arm[Math.floor(t)], b = arm[Math.ceil(t)], f = t % 1;
      const strength = Math.min(1, .15 + t * .18, (arm.length - t) * .25);
      const x = a[0] + (b[0] - a[0]) * f + scatter() * 17;
      const y = a[1] + (b[1] - a[1]) * f + scatter() * 12;
      const width = 8 + rand() * 48;
      haze(x, y, width * 1.23, width * .65, i % 5 ? '#088884' : '#04202b',
           strength * (i % 5 ? .061 : .28), -.48);
      ctx.fillStyle = i % 3 ? '#43d2c4' : '#9bf0e0';
      for (let j = 0; j < 65; j++) {
        const u = scatter() * width, v = scatter() * width * .56;
        ctx.globalAlpha = strength * (.075 + rand() * .39);
        dot(x + u + v * .43, y + v - u * .46, .17 + rand() * .29);
      }
    }
    ctx.fillStyle = '#3daba9';
    for (let i = 0; i < 3500; i++) {
      const x = 790 + rand() * 1060;
      const y = 207 - (x - 1100) * .46 + scatter() * 102;
      ctx.globalAlpha = .08 + rand() * .3;
      dot(x, y, .16 + rand() * .23);
    }
  }

  // Separate seeds keep stars still when the theme or viewport changes.
  function stars(y0, y1, n, initialSeed) {
    seed = initialSeed;
    for (let i = 0; i < n; i++) {
      const x = 1817 * rand(), y = y0 + (y1 - y0) * rand();
      const light = rand(), color = rand(), chance = rand(), twinkle = rand();
      const left = Math.min(1, Math.max(day ? 0 : .035, (x - 795) / 140));
      if (chance > left * Math.min(1, (652 - y) / 346)) continue;
      if (day && light < .43) continue;
      const warm = color > .61;
      const ink = day ? (warm ? '#bc6a08' : '#006573') :
                        (warm ? '#ffdaa0' : '#9ef6f0');
      const r = (.32 + Math.pow(light, 3) * (warm ? 1.05 : .78)) * (day ? 1.23 : 1);
      if (light > .955 && !day) {
        haze(x, y, 5, 5, ink, .15);
        if (twinkle > .6) {
          ctx.fillStyle = ink;
          ctx.globalAlpha = .36;
          ctx.fillRect(x - .23, y - 3.6, .46, 7.2);
          ctx.fillRect(x - 3.6, y - .23, 7.2, .46);
        }
      }
      ctx.fillStyle = ink;
      ctx.globalAlpha = .26 + light * .74;
      dot(x, y, r);
    }
  }
  stars(0, 652, 1510, 0xd012e8);
  for (let y = 0; y > top; y -= 300) stars(y - 300, y, 505, 0x12989 - y);
  function constellation(points, edges) {
    ctx.lineWidth = day ? .68 : .51;
    ctx.strokeStyle = day ? '#d48816' : '#e9ce8e';
    ctx.globalAlpha = day ? .68 : .44;
    ctx.beginPath();
    for (const [a, b] of edges) {
      ctx.moveTo(points[a][0], points[a][1]);
      ctx.lineTo(points[b][0], points[b][1]);
    }
    ctx.stroke();
    ctx.fillStyle = day ? '#db8307' : '#ffdc97';
    ctx.globalAlpha = 1;
    for (const [x, y, r] of points) {
      if (!day) haze(x, y, 6, 6, '#f9ae4b', .16);
      dot(x, y, day ? r * 1.24 : r);
    }
  }
  constellation([[994,136,1.75],[1017,137,1.32],[1025,129,.92],[1044,121,1.5],
                 [1042,108,.92],[1043,94,1.36],[1056,163,1.16]],
                [[0,1],[1,2],[2,3],[2,4],[3,4],[4,5],[3,6]]);
  constellation([[1542,75,.95],[1562,55,1.66],[1584,53,1.67],[1592,40,1.2],
                 [1591,73,1.16],[1622,32,1.1],[1634,18,1.62]],
                [[0,1],[1,2],[2,3],[2,4],[2,5],[5,6]]);

  // Oblique ellipses sampled by arc length, with finer grain on the far side.
  function orbit(cx, cy, rx, tilt, ry, bodies, outer) {
    const gold = day ? '#df8103' : '#ffbf71';
    const step = outer ? 3.37 : 2.96;
    const count = outer ? 3200 : 1900;
    let px = cx + rx, py = cy - tilt, length = 0;
    ctx.fillStyle = gold;
    for (let i = 1; i <= count; i++) {
      const a = i * tau / count, c = Math.cos(a), s = Math.sin(a);
      const x = cx + rx * c, y = cy - tilt * c + ry * s;
      length += Math.sqrt((x - px) ** 2 + (y - py) ** 2);
      px = x; py = y;
      if (length < step) continue;
      length -= step;
      const near = .5 - .5 * s;
      ctx.globalAlpha = (day ? .44 + .53 * near : .25 + .57 * near) * (outer ? 1 : .78);
      dot(x, y, (outer ? .58 : .5) + near * .25 + (day ? .15 : 0));
    }
    for (const [c, side, r] of bodies) {
      const x = cx + rx * c;
      const y = cy - tilt * c + side * ry * Math.sqrt(1 - c * c);
      if (!day) haze(x, y, r * 4.6, r * 4.6, '#ffac38', .4);
      ctx.globalAlpha = 1;
      ctx.fillStyle = gold;
      dot(x, y, r * (day ? 1.48 : 1));
      ctx.fillStyle = '#ffefb4';
      dot(x, y, r * .69);
    }
  }
  orbit(1316, 300, 399, 115, 101,
        [[1,1,2.16],[.493,-1,2.53],[-.118,-1,2.18],[-.69,-1,1.03],[-1,1,2]], true);
  orbit(1303, 313, 239, 76, 44,
        [[-1,1,1.45],[-.958,1,.86],[.925,1,1.23],[1,1,1.8],[.971,-1,1.24]], false);

  // Each array describes a wave crest. Cubic interpolation across the screen
  // and perspective along the depth axis make the points flow as one mesh.
  const ridges = [
    [782,772,790,811,810,779,729,674,646,659,686,695,705,704,670,610,542,466,389,324],
    [818,809,818,824,827,799,757,721,698,702,716,722,744,739,719,670,622,554,486,422],
    [832,818,823,830,839,803,783,782,779,736,712,721,746,745,730,701,683,645,601,571],
    [849,826,817,820,839,850,849,830,790,776,767,763,761,744,730,693,693,685,684,688]
  ];
  function curve(a, x) {
    const i = Math.max(0, Math.floor(x / 100)), f = x / 100 - i;
    const p = a[i], q = a[i + 1];
    const m = (q - (a[i - 1] ?? p)) * .5;
    const n = ((a[i + 2] ?? q) - p) * .5;
    return p + f * (m + f * (3 * (q - p) - 2 * m - n + f * (2 * (p - q) + m + n)));
  }
  seed = 0x1efab;
  for (let layer = 0; layer < 4; layer++) {
    const count = [17, 16, 15, 14][layer];
    const base = ridges[layer], next = ridges[layer + 1];
    if (!day) {
      haze([786,845,995,1604][layer], [665,718,735,703][layer],
           258, 54, '#008882', .053 + .017 * layer, -.09);
      haze(1730, [473,551,639,698][layer], 227, 23, '#16b1a0',
           .07, [-.65,-.59,-.38,-.05][layer]);
    }
    for (let row = 0; row < (next ? count : 240); row++) {
      const t = row / count;
      const depth = layer + t;
      const z = next ? .5 - .5 * Math.cos(t * Math.PI) : t * t;
      if (!next && 675 + 189 * z > bottom) break;
      const spacing = 4.15 + depth * .45 + depth ** 3 * .133 + (!next ? 9 * z : 0);
      const offset = 1190 + 34 * Math.sin(depth * 1.8);
      const crest = Math.exp(-t * t * 38);
      const shine = (.18 + layer * .144 + crest * .27) * (day ? 1.04 : 1.19);
      const radius = (.35 + .081 * depth + (next ? 0 : .74 * t)) * (day ? 1.32 : 1);
      ctx.fillStyle = day ? ['#2b9fa8','#0d999e','#008d91','#007d81'][layer]
                          : ['#209996','#3ac6b7','#58dad2','#73fce9'][layer];
      for (let j = Math.floor(-offset / spacing); j * spacing < 1830 - offset; j++) {
        const x = offset + j * spacing;
        if (x < -3 || x > 1820) continue;
        const h0 = curve(base, x);
        const h1 = next ? curve(next, x) : h0 + 221 + 30 * Math.cos(x * .006);
        const y = h0 + z * (h1 - h0) +
                  (next ? 8 * Math.sin(Math.PI * t) * Math.sin(x * .012 + depth * 2) : 0);
        const strength = .55 + .45 * x / 1817;
        ctx.globalAlpha = Math.min(1, strength * shine * (.63 + rand() * .78));
        dot(x, y, radius * (.87 + .35 * rand()) * (.85 + x * .00013));
      }
    }
  }
  ctx.restore();
};
