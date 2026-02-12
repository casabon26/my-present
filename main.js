onload = () => {
  document.body.classList.remove("container");
};

// Petal spawn and message flash logic
(() => {
  const messages = [
    "You will be my Valentine ! ❤️",
    "Will you be my Valentine?",
    "You make my heart smile",
    "Right by your side",
    "My love grows for you",
    "My heart is yours",
    "You are my sunshine",
    "Sweet like you",
    "You're my favorite",
    "Love you to the moon",
    "You complete me",
    "My heart beats for you",
    "Yours truly",
    "You're the one",
    "Can't stop thinking of you",
    "You stole my heart",
    "All my love to you",
    "With you I'm home",
    "Say you'll be mine",
    "Every day with you is magic",
    "You + me = ❤️"
  ];
  let msgIndex = 0;

  const container = document.getElementById('petal-container');
  const msgEl = document.getElementById('message-flash');

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createPetal(originX, originY, word) {
    const el = document.createElement('div');
    el.className = 'petal';
    const inner = document.createElement('div');
    inner.className = 'petal-inner';

    const dur = rand(6.0, 9.0).toFixed(2) + 's';
    // initial horizontal offset (small jitter around spawn)
    const xInit = Math.round(rand(-20, 20));
    // compute a target horizontal move toward center of screen so petals "sweep" inward
    const screenCenterX = window.innerWidth / 2;
    // aim toward center but with some randomness
    const toCenterFactor = 0.6 + Math.random() * 0.4; // 0.6-1.0
    const xTarget = Math.round((screenCenterX - originX) * toCenterFactor + rand(-40, 40));
    const r1 = Math.round(rand(20, 120)) + 'deg';
    const sway = Math.round(rand(18, 80)) + 'px';
    const swayDur = (rand(2.6, 4.8)).toFixed(2) + 's';

    el.style.setProperty('--dur', dur);
    el.style.setProperty('--x', xInit + 'px');
    el.style.setProperty('--x2', xTarget + 'px');
    el.style.setProperty('--r1', r1);
    inner.style.setProperty('--sway', sway + 'px');
    inner.style.setProperty('--swayDur', swayDur);

    // place at origin (page coordinates)
    el.style.left = originX + 'px';
    el.style.top = originY + 'px';
    el.style.transform = 'translate3d(0,0,0) rotate(' + Math.round(rand(-40,40)) + 'deg)';

    // add the word span
    const span = document.createElement('span');
    span.textContent = word;
    inner.appendChild(span);

    el.appendChild(inner);

    // when fall animation completes, freeze petal on ground at final position
    el.addEventListener('animationend', (ev) => {
      if (ev.animationName && ev.animationName.indexOf('petal-fall') === -1) return;
      // stop inner sway so it sits naturally on ground
      inner.style.animation = 'none';
      // compute final onscreen position and pin element there
      const rect = el.getBoundingClientRect();
      el.style.position = 'fixed';
      el.style.left = rect.left + 'px';
      el.style.top = rect.top + 'px';
      // remove transforms so it looks natural
      el.style.transform = 'none';
      el.classList.add('landed');
    });

    container.appendChild(el);
    return {el, inner};
  }

  function showMessageAndPetals() {
    const msg = messages[msgIndex % messages.length];
    msgIndex++;

    // choose a random flower and pick a random point around it (both sides)
    const flowers = Array.from(document.querySelectorAll('.flower'));
    let originX = window.innerWidth / 2;
    let originY = window.innerHeight / 3;
    if (flowers.length) {
      const f = flowers[Math.floor(Math.random() * flowers.length)];
      // prefer the leafs/head block as the petal origin
      const head = f.querySelector('.flower__leafs') || f;
      const rect = head.getBoundingClientRect();
      // start from the top-center of the flower head so petals fall from the bloom
      originX = rect.left + rect.width / 2 + window.scrollX;
      originY = rect.top + rect.height * 0.12 + window.scrollY;
    }

    // create a single large petal that carries the message
    const ox = originX + rand(-4, 4);
    const oy = originY + rand(-6, 6);
    const petObj = createPetal(ox, oy, msg);
    if (petObj && petObj.el) {
      petObj.el.classList.add('large');
      // make the single petal a little slower and more visible
      petObj.el.style.setProperty('--dur', '8s');
      petObj.inner.style.setProperty('--swayDur', '4.4s');
      petObj.inner.style.setProperty('--sway', '46px');
    }
  }

  // start after 0.8s and then every 5s (one clear petal at a time)
  setTimeout(() => {
    showMessageAndPetals();
    setInterval(showMessageAndPetals, 5000);
  }, 800);

})();
