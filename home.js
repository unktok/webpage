/* Home page canvases. Loaded by index.html only.
   - Headline: original lettering set in the same tiles as the octopus
   - Octopus: the logo mark rebuilt from pixels that gather, sway and scatter
   - Field: many possible scientific systems, with only a small cluster lit */

(() => {
  const PINK = '#ff4499';
  const INK = '#f4f1ea';
  const UNKNOWN = '#b0ada5';
  const TINTS = ['#7fffe1', '#b89dff', '#f6c87a', '#ff9ec7'];

  // The logo mark on a 76-column grid: # body, o eye, . empty
  const MARK = [
    '..................................########..................................',
    '...............................##############...............................',
    '.............................##################.............................',
    '...........................######################...........................',
    '..........................########################..........................',
    '.........................##########################.........................',
    '........................############################........................',
    '.......................##############################.......................',
    '......................################################......................',
    '......................################################......................',
    '.....................##################################.....................',
    '.....................##################################.....................',
    '....................####################################....................',
    '....................#######ooo################ooo#######....................',
    '...................#######ooooo##############ooooo######....................',
    '...................#######ooooo##############ooooo#######...................',
    '...................#######ooooo##############ooooo#######...................',
    '...................########ooo################ooo########...................',
    '...................######################################...................',
    '#..................######################################..................#',
    '#..................######################################..................#',
    '#...............############################################...............#',
    '##...........#################################################............##',
    '.#..........####################################################............',
    '.##........######################################################........#..',
    '.####.....########################################################.....#####',
    '############################################################################',
    '############################################################################',
    '.##########################################################################.',
    '.##########################################################################.',
    '..###################################.####################################..',
    '..###################################.####################################..',
    '..#..##################################################################.##..',
    '......###############################.################################......',
    '......###############################..###############################......',
    '......###############################..###############################......',
    '.......##############################..################################.....',
    '......##############################....##############################......',
    '.......#############################....#############################.......',
    '.........##########################......##########################.........',
    '..........##...####################......####################...##..........',
    '...........##...##################........###################...............',
    '................#################..........##################.#.............',
    '................###############..............###############................',
    '......................######....................######......................',
  ];

  // Headline lettering drawn for this page: [rows below the ascender, tiles].
  // To change the headline's words, add any missing letters here.
  const LETTERS = {
    'B': [0, ['######.', '#######', '##...##', '##...##', '##...##', '######.', '######.', '##...##', '##...##', '##...##', '#######', '######.']],
    'r': [4, ['##.##', '#####', '###..', '##...', '##...', '##...', '##...', '##...']],
    'i': [0, ['##', '##', '..', '..', '##', '##', '##', '##', '##', '##', '##', '##']],
    'n': [4, ['##.###.', '#######', '###..##', '##...##', '##...##', '##...##', '##...##', '##...##']],
    'o': [4, ['.#####.', '#######', '##...##', '##...##', '##...##', '##...##', '#######', '.#####.']],
    'g': [4, ['.###.##', '#######', '##..###', '##...##', '##...##', '##..###', '#######', '.###.##', '.....##', '##...##', '#######', '.#####.']],
    't': [1, ['.##..', '.##..', '.##..', '#####', '#####', '.##..', '.##..', '.##..', '.##..', '.####', '..###']],
    'h': [0, ['##.....', '##.....', '##.....', '##.....', '##.###.', '#######', '###..##', '##...##', '##...##', '##...##', '##...##', '##...##']],
    'e': [4, ['.#####.', '#######', '##...##', '#######', '#######', '##.....', '#######', '.######']],
    'u': [4, ['##...##', '##...##', '##...##', '##...##', '##...##', '##..###', '#######', '.###.##']],
    'k': [0, ['##.....', '##.....', '##.....', '##.....', '##...##', '##..##.', '##.##..', '####...', '####...', '##.##..', '##..##.', '##...##']],
    'w': [4, ['##..##..##', '##..##..##', '##..##..##', '##..##..##', '##..##..##', '##..##..##', '##########', '.###..###.']],
    '.': [10, ['##', '##']],
  };

  const HEADLINE_WIDE = [['Bringing'], ['the unknown', true], ['to known.']];
  const HEADLINE_NARROW = [['Bringing'], ['the', true], ['unknown', true], ['to known.']];
  const LINE_ROWS = 19;
  const LETTER_GAP = 2;
  const WORD_GAP = 4;

  function layOutLine(text) {
    const tiles = [];
    let x = 0;
    for (const char of text) {
      if (char === ' ') {
        x += WORD_GAP;
        continue;
      }
      const [top, rows] = LETTERS[char];
      rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) if (row[i] === '#') tiles.push([x + i, top + j]);
      });
      x += rows[0].length + LETTER_GAP;
    }
    return { tiles, width: x - LETTER_GAP };
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Seeded, so the layout is the same on every visit and after every resize
  function seededRandom(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function prepare(canvas) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const ctx = canvas.getContext('2d');
    if (!width || !height || !ctx) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    return ctx;
  }

  function initOctopus() {
    const canvas = document.getElementById('octopus-canvas');
    const spot = document.getElementById('octopus-spot');
    const headline = document.getElementById('dot-headline');
    if (!canvas || !spot || !headline) return;

    const hero = canvas.parentElement;
    const startedAt = performance.now();
    const away = { x: -9999, y: -9999 };
    let pointer = away;
    let onScreen = true;
    let frame = 0;
    let scene = null;

    // Sizes the heading box to the lettering, so the copy below it lines up
    function measureHeadline() {
      const available = headline.clientWidth;
      const layOut = (lines) => lines.map(([text, unknown]) => ({ ...layOutLine(text), unknown }));
      const widest = (lines) => Math.max(...lines.map((line) => line.width));
      let lines = layOut(HEADLINE_WIDE);
      let cell = Math.min(7, Math.floor(available / widest(lines)));
      if (cell < 5) {
        lines = layOut(HEADLINE_NARROW);
        cell = Math.min(7, Math.max(3, Math.floor(available / widest(lines))));
      }
      headline.style.height = `${(lines.length * LINE_ROWS - 3) * cell}px`;
      return { lines, cell };
    }

    function headlineTiles({ lines, cell }, left, top) {
      const random = seededRandom(5);
      const tiles = [];
      lines.forEach(({ tiles: line, width, unknown }, row) => {
        for (const [i, j] of line) {
          const tile = (reach, angle, color, alpha) => {
            const startAngle = random() * Math.PI * 2;
            const startDistance = 30 + random() * 160;
            tiles.push({
              x: left + i * cell + Math.cos(angle) * reach,
              y: top + (row * LINE_ROWS + j) * cell + Math.sin(angle) * reach * 0.7,
              i, j, cell, color, alpha,
              low: unknown ? 0.22 : 0,
              floating: reach > 0,
              delay: random() * 0.35,
              phase: random() * Math.PI * 2,
              startX: Math.cos(startAngle) * startDistance,
              startY: Math.sin(startAngle) * startDistance,
            });
          };
          // Every letter keeps its shape. The unknown also sheds a few tiles,
          // more toward the end of the line.
          const along = i / width;
          const sheds = Boolean(unknown) && random() < 0.03 + 0.12 * along;
          tile(0, 0, unknown ? UNKNOWN : INK, sheds ? 0.45 : 1);
          if (sheds) {
            const tint = random() < 0.6 ? TINTS[Math.floor(random() * TINTS.length)] : UNKNOWN;
            tile((1.5 + random() * random() * 8 * (0.3 + along)) * cell, random() * Math.PI * 2, tint, 0.9);
          }
        }
      });
      return tiles;
    }

    function build() {
      const lettering = measureHeadline();
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width) return;
      const from = canvas.getBoundingClientRect();
      const box = spot.getBoundingClientRect();
      const left = box.left - from.left;
      const top = box.top - from.top;
      const cols = MARK[0].length;
      const rows = MARK.length;
      const wide = width > 880;
      const cell = Math.max(3, Math.floor(Math.min((box.width * 1.04) / cols, box.height / rows)));
      const originX = Math.round(left + (box.width - cols * cell) / 2);
      const originY = Math.round(top + (box.height - rows * cell) / 2 - cell * 2);
      const random = seededRandom(7);
      const title = headline.getBoundingClientRect();
      const cells = headlineTiles(lettering, title.left - from.left, title.top - from.top);

      MARK.forEach((row, j) => {
        for (let i = 0; i < cols; i++) {
          if (row[i] === '.') continue;
          // Pixels come loose toward the arm tips; the head stays whole
          const low = Math.max(0, (j - rows * 0.56) / (rows * 0.44));
          const side = Math.abs(i - cols / 2) / (cols / 2);
          const loose = row[i] === '#' && random() < low * 0.42 + Math.max(0, side - 0.55) * 0.55;
          const drift = loose ? Math.pow(random(), 2.2) * 26 * cell * (0.35 + low) : 0;
          const direction = Math.atan2(j - rows * 0.4, i - cols / 2) + (random() - 0.5) * 0.9;
          const x = originX + i * cell + Math.cos(direction) * drift;
          const y = originY + j * cell + Math.sin(direction) * drift;
          const startAngle = random() * Math.PI * 2;
          const startDistance = 60 + random() * 260;
          const delay = random() * 0.35;
          const alpha = loose ? 0.45 + random() * 0.55 : 1;
          const tint = loose && random() < 0.3 ? TINTS[Math.floor(random() * TINTS.length)] : PINK;
          const phase = random() * Math.PI * 2;
          // Keep loose pixels off the header and the copy
          if (drift && (y < 92 || (wide ? x < left - 24 : y < top))) continue;
          cells.push({
            x, y, i, j, cell, low, delay, alpha, phase,
            floating: drift > cell,
            color: row[i] === 'o' ? '#ffffff' : tint,
            startX: Math.cos(startAngle) * startDistance,
            startY: Math.sin(startAngle) * startDistance,
          });
        }
      });

      const dust = [];
      const count = Math.round((width * height) / 5200);
      for (let n = 0; n < count; n++) {
        const x = Math.pow(random(), 0.62) * width;
        const y = random() * height;
        const behindCopy = wide ? x / width < 0.46 : y < top;
        dust.push({
          x, y,
          alpha: behindCopy ? 0.1 + random() * 0.12 : 0.16 + random() * 0.5,
          color: random() < 0.72 ? '#8c8981' : TINTS[Math.floor(random() * TINTS.length)],
          size: Math.max(2, Math.round(cell * (random() < 0.7 ? 0.5 : 0.75))),
          phase: random() * Math.PI * 2,
        });
      }
      scene = { cells, dust };
    }

    function draw(time) {
      if (!scene) return;
      const ctx = prepare(canvas);
      if (!ctx) return;
      const { cells, dust } = scene;
      const still = reduceMotion.matches;

      for (const d of dust) {
        ctx.globalAlpha = d.alpha * (0.75 + 0.25 * Math.sin(time * 0.9 + d.phase));
        ctx.fillStyle = d.color;
        ctx.fillRect(
          Math.round((d.x + Math.sin(time * 0.18 + d.phase) * 14) / 2) * 2,
          Math.round((d.y + Math.cos(time * 0.14 + d.phase) * 14) / 2) * 2,
          d.size, d.size,
        );
      }

      for (const c of cells) {
        const { cell } = c;
        const progress = still ? 1 : Math.min(1, Math.max(0, (time - c.delay) / 1.1));
        const eased = 1 - Math.pow(1 - progress, 4);
        let x = c.x + c.startX * (1 - eased);
        let y = c.y + c.startY * (1 - eased);
        if (!still) {
          x += Math.sin(time * 1.1 + c.j * 0.22) * c.low * cell * 1.3;
          y += Math.sin(time * 0.8 + c.i * 0.12) * c.low * cell * 0.9;
          if (c.floating) {
            x += Math.sin(time * 0.5 + c.phase) * cell * 1.6;
            y += Math.cos(time * 0.4 + c.phase) * cell * 1.6;
          }
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 110) {
            const push = ((1 - distance / 110) * 46) / (distance || 1);
            x += dx * push;
            y += dy * push;
          }
        }
        ctx.globalAlpha = c.alpha * (0.35 + 0.65 * eased);
        ctx.fillStyle = c.color;
        ctx.fillRect(Math.round(x), Math.round(y), cell - 1, cell - 1);
      }
      ctx.globalAlpha = 1;
    }

    const now = () => (performance.now() - startedAt) / 1000;

    function run() {
      cancelAnimationFrame(frame);
      if (reduceMotion.matches) {
        draw(0);
        return;
      }
      if (!onScreen) return;
      let last = 0;
      const tick = (ms) => {
        frame = requestAnimationFrame(tick);
        if (ms - last < 30) return;
        last = ms;
        draw(now());
      };
      frame = requestAnimationFrame(tick);
    }

    hero.addEventListener('pointermove', (e) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
    });
    hero.addEventListener('pointerleave', () => { pointer = away; });
    reduceMotion.addEventListener('change', run);
    new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      run();
    }).observe(canvas);
    new ResizeObserver(() => { build(); draw(now()); }).observe(hero);

    headline.classList.add('is-drawn');
    build();
    run();
  }

  function initField() {
    const canvas = document.getElementById('field-canvas');
    if (!canvas) return;
    let glyphs = [];
    let frame = 0;

    function build() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width) return;
      const cols = Math.floor((width + 12) / 32);
      const rows = Math.floor((height + 12) / 33);
      const pitch = (width - 20) / (cols - 1);
      const random = seededRandom(41);
      const centerX = Math.max(2.5, cols * 0.17);
      const centerY = rows * 0.56;
      glyphs = [];
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          // Each glyph is a mirrored 5 by 5 pattern
          const bits = [];
          for (let y = 0; y < 5; y++) {
            for (let x = 0; x < 3; x++) {
              if (random() >= 0.52) continue;
              bits.push([x, y]);
              if (x < 2) bits.push([4 - x, y]);
            }
          }
          const reach = 1.95 + (random() - 0.5) * 0.5;
          glyphs.push({
            x: Math.round(i * pitch),
            y: j * 33,
            bits,
            lit: Math.hypot((i - centerX) / 1.25, j - centerY) < reach,
            heat: 0,
            alpha: 0.2 + random() * 0.14,
            tint: TINTS[Math.floor(random() * TINTS.length)],
          });
        }
      }
    }

    function draw() {
      const ctx = prepare(canvas);
      if (!ctx) return;
      for (const g of glyphs) {
        const warm = !g.lit && g.heat > 0.01;
        ctx.globalAlpha = g.lit ? 1 : Math.max(g.alpha, g.heat);
        ctx.fillStyle = g.lit ? PINK : warm ? g.tint : INK;
        for (const [x, y] of g.bits) ctx.fillRect(g.x + x * 4, g.y + y * 4, 4, 4);
      }
      ctx.globalAlpha = 1;
    }

    function cool() {
      let warm = false;
      for (const g of glyphs) {
        if (g.heat <= 0.01) continue;
        g.heat *= 0.97;
        warm = true;
      }
      draw();
      frame = warm ? requestAnimationFrame(cool) : 0;
    }

    canvas.addEventListener('pointermove', (e) => {
      const box = canvas.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      for (const g of glyphs) {
        if (Math.hypot(g.x + 10 - x, g.y + 10 - y) < 62) g.heat = 1;
      }
      if (!frame) frame = requestAnimationFrame(cool);
    });
    new ResizeObserver(() => { build(); draw(); }).observe(canvas);
  }

  initOctopus();
  initField();
})();
