(function () {
  var wave = document.getElementById('wave');
  var tempo = document.getElementById('tempo');
  var share = document.getElementById('share');
  var N = 56, bars = [], t = 0;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (var i = 0; i < N; i++) {
    var b = document.createElement('i');
    wave.appendChild(b);
    bars.push(b);
  }

  function labels() {
    document.getElementById('tempoOut').textContent = tempo.value + ' bpm';
    document.getElementById('shareOut').textContent = share.value + '%';
  }

  function draw() {
    var speed = tempo.value / 128;
    var played = Math.round(N * share.value / 100);
    for (var i = 0; i < N; i++) {
      var h = 0.25 + 0.75 * Math.abs(Math.sin(i * 0.45 + t * speed) * Math.cos(i * 0.13 - t * 0.4 * speed));
      bars[i].style.height = Math.round(h * 100) + '%';
      bars[i].className = i < played ? 'on' : '';
    }
  }

  function loop() {
    t += 0.04;
    draw();
    requestAnimationFrame(loop);
  }

  tempo.addEventListener('input', function () { labels(); if (reduce) draw(); });
  share.addEventListener('input', function () { labels(); if (reduce) draw(); });
  labels();
  draw();
  if (!reduce) loop();
})();
