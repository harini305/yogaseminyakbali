// Tiger-stripe brush reveal.
// The incoming photo is drawn into an inline SVG and revealed through a mask of curved
// brush stripes (like the stripes on the Yoga 108 tiger). Each stripe draws itself across
// the frame (stroke-dashoffset), then its stroke-width grows until the stripes overlap.
// Only the SVG mask animates; the base <img> never gets a transform.
import { gsap } from 'gsap';

const NS = 'http://www.w3.org/2000/svg';
let uid = 0;

const parsePos = (pos = '50% 50%') => pos.split(/\s+/).map((v) => parseFloat(v) / 100);

/** Load and decode an image before any transition uses it. */
export function preload(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    const done = () => resolve({ w: img.naturalWidth || 1600, h: img.naturalHeight || 1000 });
    if (img.decode) img.decode().then(done, done);
    else img.onload = done;
  });
}

/**
 * Build the stripe-reveal overlay inside `host` and return a paused GSAP timeline.
 * opts: { src, natural:{w,h}, pos, angle (deg, travel direction), count, curve (-1..1),
 *         order: 'forward'|'reverse'|'center', speed (1 = hero timing) }
 */
export function stripeReveal(host, opts) {
  const { src, natural, pos, angle = 0, count = 6, curve = 1, order = 'forward', speed = 1 } = opts;
  const W = host.clientWidth;
  const H = host.clientHeight;
  const id = `stripe-mask-${++uid}`;

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'stripe-layer');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');

  // object-fit: cover + object-position, reproduced exactly so the hand-off is invisible
  const [px, py] = parsePos(pos);
  const scale = Math.max(W / natural.w, H / natural.h);
  const iw = natural.w * scale;
  const ih = natural.h * scale;

  const mask = document.createElementNS(NS, 'mask');
  mask.setAttribute('id', id);
  mask.setAttribute('maskUnits', 'userSpaceOnUse');
  mask.setAttribute('x', '0');
  mask.setAttribute('y', '0');
  mask.setAttribute('width', W);
  mask.setAttribute('height', H);

  // stripe geometry
  const t = (angle * Math.PI) / 180;
  const u = [Math.cos(t), Math.sin(t)]; // travel direction
  const v = [-Math.sin(t), Math.cos(t)]; // across the stripes
  const cx = W / 2;
  const cy = H / 2;
  const e = Math.abs((W / 2) * v[0]) + Math.abs((H / 2) * v[1]); // half extent across
  const f = Math.abs((W / 2) * u[0]) + Math.abs((H / 2) * u[1]); // half extent along
  const s = (2 * e) / count;
  const bend = curve * s * 0.8;
  const reach = f + s * 1.5;
  const finalWidth = s * 1.45 + Math.abs(bend) * 2 + 4;
  const startWidth = Math.max(6, s * 0.16); // a visible brush stroke from the first frame

  const paths = [];
  for (let i = 0; i < count; i++) {
    const o = -e + s * (i + 0.5);
    // each stripe gets a slight individual wobble so they read as brush strokes
    const wob = (i % 2 ? 1 : -1) * s * 0.12;
    const x0 = cx + v[0] * o - u[0] * reach;
    const y0 = cy + v[1] * o - u[1] * reach;
    const x1 = cx + v[0] * o + u[0] * reach;
    const y1 = cy + v[1] * o + u[1] * reach;
    const mx = (x0 + x1) / 2 + v[0] * (bend + wob);
    const my = (y0 + y1) / 2 + v[1] * (bend + wob);
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M${x0.toFixed(1)} ${y0.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`);
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', '#fff');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('stroke-width', startWidth.toFixed(1));
    mask.appendChild(p);
    paths.push(p);
  }

  const defs = document.createElementNS(NS, 'defs');
  defs.appendChild(mask);
  svg.appendChild(defs);

  const image = document.createElementNS(NS, 'image');
  image.setAttribute('href', src);
  image.setAttribute('x', ((W - iw) * px).toFixed(2));
  image.setAttribute('y', ((H - ih) * py).toFixed(2));
  image.setAttribute('width', iw.toFixed(2));
  image.setAttribute('height', ih.toFixed(2));
  image.setAttribute('preserveAspectRatio', 'none');
  image.setAttribute('mask', `url(#${id})`);
  svg.appendChild(image);
  host.appendChild(svg);

  // stagger order
  let seq = paths.map((_, i) => i);
  if (order === 'reverse') seq.reverse();
  if (order === 'center') {
    const mid = (count - 1) / 2;
    seq.sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid));
  }

  const draw = 0.9 * speed;
  const grow = 1.2 * speed;
  const stagger = 0.08 * speed;
  const tl = gsap.timeline({ paused: true });
  seq.forEach((idx, k) => {
    const p = paths[idx];
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len} ${len}`;
    p.style.strokeDashoffset = `${len}`;
    tl.to(p, { strokeDashoffset: 0, duration: draw, ease: 'power2.out' }, k * stagger);
    tl.to(p, { attr: { 'stroke-width': finalWidth }, duration: grow, ease: 'power3.inOut' }, k * stagger + 0.25 * speed);
  });

  tl.eventCallback('onComplete', null);
  return { tl, svg, destroy: () => svg.remove() };
}
