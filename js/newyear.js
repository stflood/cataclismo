(function () {
  var c = document.createElement('canvas');
  c.id = 'ny-snow';
  c.style.position = 'fixed';
  c.style.left = '0';
  c.style.top = '0';
  c.style.width = '100%';
  c.style.height = '100%';
  c.style.pointerEvents = 'none';
  c.style.zIndex = '999';
  document.body.appendChild(c);

  var ctx = c.getContext('2d');
  var w = 0, h = 0, dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  var flakes = [];
  var COUNT = 90;

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    c.width = Math.floor(w * dpr);
    c.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function makeFlake(spawnTop) {
    return {
      x: rand(0, w),
      y: spawnTop ? rand(-h, 0) : rand(0, h),
      r: rand(1.2, 3.8),
      vy: rand(0.5, 1.6),
      vx: rand(-0.4, 0.4),
      drift: rand(0, Math.PI * 2),
      driftSpeed: rand(0.004, 0.012),
      alpha: rand(0.35, 0.9)
    };
  }

  function init() {
    resize();
    flakes = [];
    for (var i = 0; i < COUNT; i++) flakes.push(makeFlake(false));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.drift += f.driftSpeed;
      f.x += f.vx + Math.sin(f.drift) * 0.35;
      f.y += f.vy;
      if (f.y > h + 8) {
        flakes[i] = makeFlake(true);
        flakes[i].y = -8;
        continue;
      }
      if (f.x > w + 8) f.x = -8;
      if (f.x < -8) f.x = w + 8;

      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,255,255,' + f.alpha + ')';
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  init();
  requestAnimationFrame(tick);
})();
