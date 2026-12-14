(function () {
  if (!window.particlesJS || !document.getElementById('particles-js')) return;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.innerWidth < 700;
  particlesJS('particles-js', {
    particles: {
      number: { value: small ? 38 : 80, density: { enable: true, value_area: 900 } },
      color: { value: ['#ba87aa', '#e7d3e1', '#9b5a85'] },
      shape: { type: 'circle' },
      opacity: { value: 0.7, random: true, anim: { enable: !still, speed: 0.6, opacity_min: 0.2, sync: false } },
      size: { value: 2.6, random: true },
      line_linked: { enable: true, distance: 140, color: '#ba87aa', opacity: 0.3, width: 1 },
      move: { enable: !still, speed: 1.1, direction: 'none', random: false, straight: false, out_mode: 'out' }
    },
    interactivity: {
      detect_on: 'window',
      events: { onhover: { enable: !still && !small, mode: 'grab' }, onclick: { enable: false }, resize: true },
      modes: { grab: { distance: 170, line_linked: { opacity: 0.45 } } }
    },
    retina_detect: true
  });
})();
