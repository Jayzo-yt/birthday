// Function to start music immediately
function playMusic() {
  const music = document.getElementById('background-music');
  if (music) {
    music.volume = 0.5; // Set volume to 50%
    music.loop = true; // Ensure looping
    
    // Try to play immediately without any delay
    const playPromise = music.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Audio started playing
          console.log('Audio playing automatically');
        })
        .catch(error => {
          // Auto-play was prevented, try muted first (some browsers allow muted autoplay)
          music.muted = true;
          music.play()
            .then(() => {
              // Unmute immediately after starting
              music.muted = false;
              console.log('Audio playing (unmuted)');
            })
            .catch(() => {
              // Muted autoplay also failed, wait for user interaction
              music.muted = false; // Reset mute
              
              // Try on any user interaction
              const tryPlay = () => {
                music.play().catch(e => console.log('Audio play failed:', e));
              };
              
              // Listen to multiple interaction types
              document.addEventListener('click', tryPlay, { once: true });
              document.addEventListener('touchstart', tryPlay, { once: true });
              document.addEventListener('keydown', tryPlay, { once: true });
              document.addEventListener('scroll', tryPlay, { once: true });
              window.addEventListener('focus', tryPlay, { once: true });
            });
        });
    }
  }
}

// Function to create floating hearts
function createFloatingHeart(x, y) {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.innerHTML = '❤️';
  heart.style.left = x + 'px';
  heart.style.top = y + 'px';
  document.body.appendChild(heart);

  setTimeout(() => {
    if (heart && heart.parentNode) {
      heart.remove();
    }
  }, 3000);
}

// Create hearts on click
document.addEventListener('click', function (e) {
  if (Math.random() > 0.7) { // 30% chance to create heart
    createFloatingHeart(e.clientX, e.clientY);
  }
});

// Try to play music immediately when script loads (before DOMContentLoaded)
(function() {
  // Try immediately if audio element exists
  if (document.getElementById('background-music')) {
    playMusic();
  }
})();

// Also try when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', playMusic);
} else {
  // DOM is already ready, play immediately
  playMusic();
}

// Try to play on any user interaction as fallback
const tryPlayOnInteraction = function() {
  const music = document.getElementById('background-music');
  if (music && music.paused) {
    playMusic();
  }
};

// Listen to multiple interaction types to start audio
document.addEventListener('click', tryPlayOnInteraction, { once: true });
document.addEventListener('touchstart', tryPlayOnInteraction, { once: true });
document.addEventListener('keydown', tryPlayOnInteraction, { once: true });
document.addEventListener('scroll', tryPlayOnInteraction, { once: true });
window.addEventListener('focus', tryPlayOnInteraction, { once: true });

// Also try when page becomes visible
document.addEventListener('visibilitychange', function() {
  if (!document.hidden) {
    const music = document.getElementById('background-music');
    if (music && music.paused) {
      playMusic();
    }
  }
});
const content = document.getElementById('content');
const footer = document.getElementsByTagName('footer')[0];
const timer = document.getElementById('timer');

const second = 1000,
  minute = second * 60,
  hour = minute * 60,
  day = hour * 24;
let countDown = new Date('Jan 11, 2026 00:00:00').getTime(),
  x = setInterval(function () {
    let now = new Date().getTime(),
      distance = countDown - now;
    document.getElementById('days').innerText = Math.floor(distance / (day)),
      document.getElementById('hours').innerText = Math.floor(distance / (hour)),
      document.getElementById('minutes').innerText = Math.floor((distance % (hour)) / (minute)),
      document.getElementById('seconds').innerText = Math.floor((distance % (minute)) / second);

    if (distance < 0) {
      timer.classList.add('d-none');
      // Create burst of hearts
      for (let i = 0; i < 15; i++) {
        setTimeout(() => {
          const rect = timer.getBoundingClientRect();
          const x = rect.left + rect.width / 2 + (Math.random() - 0.5) * 400;
          const y = rect.top + rect.height / 2 + (Math.random() - 0.5) * 400;
          createFloatingHeart(x, y);
        }, i * 50);
      }
      confetti();
      clearInterval(x);
      _slideSatu();
    }

  }, second)

const _slideSatu = function () {
  const slideSatu = document.getElementById('slideSatu');
  if (slideSatu) {
    slideSatu.classList.remove('d-none');
    // Force reflow to trigger animation
    slideSatu.offsetHeight;
    // Auto-advance after image animation completes
    setTimeout(function () {
      _slideDua();
    }, 5000);
  }
};

const _slideDua = function () {
  const slideSatu = document.getElementById('slideSatu');
  const slideDua = document.getElementById('slideDua');

  if (!slideDua) return;

  setTimeout(function () {
    if (slideSatu) {
      slideSatu.classList.replace('animate__slideInDown', 'animate__backOutDown');
      setTimeout(function () {
        slideSatu.classList.add('d-none');
      }, 1000);
    }
  }, 1000);

  slideDua.classList.remove('d-none');
  // Force reflow to trigger animation
  slideDua.offsetHeight;
  
  // Initialize TypeIt when slide becomes visible
  initTypeIt1();

  // Calculate when typing will complete and auto-advance
  // TypeIt speed is 100ms per character, startDelay is 1000ms
  // TypeIt has ~250ms delay between strings
  const teks1Strings = ["Today, I send all my best prayers for you.", "May the things that make you fall also become the reason for you to keep growing.", "May the world always protect you wherever you are.", "May your days always be accompanied by love that never has limits.", "May every step you take be made easier until you achieve what you want."];
  const teks1TotalChars = teks1Strings.join('').length;
  const teks1TypingTime = (teks1TotalChars * 100) + 1000 + ((teks1Strings.length - 1) * 250);

  // Auto-advance after typing completes + 2 seconds to read
  setTimeout(function () {
    if (slideDua && !slideDua.classList.contains('d-none')) {
      slideDua.classList.replace('animate__zoomInDown', 'animate__fadeOutLeft');
      slideDua.classList.remove('animate__delay-2s', 'animate__slow');
      setTimeout(function () {
        if (slideDua && slideDua.parentNode) {
          slideDua.remove();
        }
        _slideTiga();
      }, 1000);
    }
  }, teks1TypingTime + 2000);
};

const _slideTiga = function () {
  const slideTiga = document.getElementById('slideTiga');

  if (!slideTiga) return;

  slideTiga.classList.remove('d-none');
  // Force reflow to trigger animation
  slideTiga.offsetHeight;
  
  // Initialize TypeIt when slide becomes visible
  initTypeIt2();

  // Calculate when typing will complete and auto-advance
  // TypeIt speed is 100ms per character, startDelay is 500ms
  // TypeIt has ~300ms delay between strings (increased for better spacing)
  const teks2Strings = ["With or without me, may the universe always make you happy in whatever way.", " ", "May God bless you on your birthday, thank you for persevering until now.", " ", "- Wish all you the best"];
  const teks2TotalChars = teks2Strings.join('').length;
  // Increased delay between strings to 300ms and added extra buffer
  const teks2TypingTime = (teks2TotalChars * 100) + 500 + ((teks2Strings.length - 1) * 300) + 500;

  // Auto-advance after typing completes + 3 seconds to read (increased from 2)
  setTimeout(function () {
    if (slideTiga && !slideTiga.classList.contains('d-none')) {
      slideTiga.classList.remove('animate__delay-2s', 'animate__slow');
      slideTiga.classList.replace('animate__fadeInRight', 'animate__fadeOut');
      setTimeout(function () {
        if (slideTiga && slideTiga.parentNode) {
          slideTiga.remove();
        }
        _slideEmpat();
      }, 1000);
    }
  }, teks2TypingTime + 3000);
}

function getRandomPosition(element) {
  var x = document.body.offsetHeight - element.clientHeight;
  var y = document.body.offsetWidth - element.clientWidth;
  var randomX = Math.floor(Math.random() * 500);
  var randomY = Math.floor(Math.random() * y);
  return [randomX, randomY];
};

const _slideEmpat = function () {
  const slideEmpat = document.getElementById('slideEmpat');
  const btn = document.getElementsByTagName('button');
  if (!slideEmpat) return;
  
  slideEmpat.classList.remove('d-none');
  // Force reflow to trigger animation
  slideEmpat.offsetHeight;

  btn[0].addEventListener('click', function () {
    // Create a sad face emoji
    const rect = slideEmpat.getBoundingClientRect();
    createFloatingHeart(rect.left + rect.width / 2, rect.top + rect.height / 2);

    var xy = getRandomPosition(slideEmpat);
    slideEmpat.style.transition = 'all 0.5s ease';
    slideEmpat.style.top = xy[0] + 'px';
    slideEmpat.style.transform = 'rotate(' + (Math.random() * 20 - 10) + 'deg)';

    // Reset transform after animation
    setTimeout(() => {
      slideEmpat.style.transform = 'rotate(0deg)';
    }, 500);
  });

  btn[1].addEventListener('click', function () {
    // Create multiple hearts
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        const rect = slideEmpat.getBoundingClientRect();
        const x = rect.left + rect.width / 2 + (Math.random() - 0.5) * 200;
        const y = rect.top + rect.height / 2 + (Math.random() - 0.5) * 200;
        createFloatingHeart(x, y);
      }, i * 100);
    }

    slideEmpat.classList.replace('animate__fadeInDown', 'animate__bounceOut');
    slideEmpat.classList.remove('animate__delay-2s');
    setTimeout(function () {
      slideEmpat.remove()
      setTimeout(() => {
        _slideLima();
      }, 500);
    }, 1000);
  })
};

const _slideLima = function () {
  const slideLima = document.getElementById('slideLima');
  if (!slideLima) return;
  
  slideLima.classList.remove('d-none');
  // Force reflow to trigger animation
  slideLima.offsetHeight;
  const trims = document.getElementById('trims');

  // Create hearts around the main heart
  const createHeartBurst = () => {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const rect = slideLima.getBoundingClientRect();
        const angle = (i / 20) * Math.PI * 2;
        const radius = 150;
        const x = rect.left + rect.width / 2 + Math.cos(angle) * radius;
        const y = rect.top + rect.height / 2 + Math.sin(angle) * radius;
        createFloatingHeart(x, y);
      }, i * 50);
    }
  };

  setTimeout(() => {
    trims.classList.remove('d-none');
    createHeartBurst();
  }, 1000);

  slideLima.addEventListener('animationend', () => {
    slideLima.classList.add('animate__delay-3s')
    slideLima.classList.replace('animate__bounceIn', 'animate__fadeOut');
    trims.classList.add('animate__animated', 'animate__fadeOut', 'animate__delay-3s');
    setTimeout(() => {
      trims.remove();
      setTimeout(() => {
        slideLima.remove();
        _slideEnam();
      }, 1000);
    }, 6000);
  });
};

const _slideEnam = function () {
  const slideEnam = document.getElementById('slideEnam');
  slideEnam.classList.remove('d-none');
};


// Initialize TypeIt for teks1 with slower speed
// Will be initialized when slide becomes visible
let typeIt1 = null;
const teks1Strings = ["Today, I send all my best prayers for you.", "May the things that make you fall also become the reason for you to keep growing.", "May the world always protect you wherever you are.", "May your days always be accompanied by love that never has limits.", "May every step you take be made easier until you achieve what you want."];

function initTypeIt1() {
  const teks1Element = document.getElementById('teks1');
  if (teks1Element && !typeIt1) {
    typeIt1 = new TypeIt("#teks1", {
      strings: teks1Strings,
      startDelay: 1000,
      speed: 100, // Slower typing speed (higher number = slower)
      waitUntilVisible: true
    }).go();
  }
}

// Initialize TypeIt for teks2 with slower speed
// Will be initialized when slide becomes visible
let typeIt2 = null;
const teks2Strings = ["With or without me, may the universe always make you happy in whatever way.", " ", "May God bless you on your birthday, thank you for persevering until now.", " ", "- Wish all you the best Bramitha!"];

function initTypeIt2() {
  const teks2Element = document.getElementById('teks2');
  if (teks2Element && !typeIt2) {
    typeIt2 = new TypeIt("#teks2", {
      strings: teks2Strings,
      startDelay: 500,
      speed: 100, // Slower typing speed (higher number = slower)
      waitUntilVisible: true
    }).go();
  }
}


new TypeIt("#trims", {
  strings: ["Thank you."],
  startDelay: 2000,
  speed: 150,
  loop: false,
  waitUntilVisible: true,
}).go();



'use strict';

var onlyOnKonami = false;

function confetti() {
  // Globals
  var $window = $(window),
    random = Math.random,
    cos = Math.cos,
    sin = Math.sin,
    PI = Math.PI,
    PI2 = PI * 2,
    timer = undefined,
    frame = undefined,
    confetti = [];

  var runFor = 2000
  var isRunning = true

  setTimeout(() => {
    isRunning = false
  }, runFor);

  // Settings
  var konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65],
    pointer = 0;

  var particles = 150,
    spread = 20,
    sizeMin = 5,
    sizeMax = 12 - sizeMin,
    eccentricity = 10,
    deviation = 100,
    dxThetaMin = -.1,
    dxThetaMax = -dxThetaMin - dxThetaMin,
    dyMin = .13,
    dyMax = .18,
    dThetaMin = .4,
    dThetaMax = .7 - dThetaMin;

  var colorThemes = [
    function () {
      return color(200 * random() | 0, 200 * random() | 0, 200 * random() | 0);
    },
    function () {
      var black = 200 * random() | 0;
      return color(200, black, black);
    },
    function () {
      var black = 200 * random() | 0;
      return color(black, 200, black);
    },
    function () {
      var black = 200 * random() | 0;
      return color(black, black, 200);
    },
    function () {
      return color(200, 100, 200 * random() | 0);
    },
    function () {
      return color(200 * random() | 0, 200, 200);
    },
    function () {
      var black = 256 * random() | 0;
      return color(black, black, black);
    },
    function () {
      return colorThemes[random() < .5 ? 1 : 2]();
    },
    function () {
      return colorThemes[random() < .5 ? 3 : 5]();
    },
    function () {
      return colorThemes[random() < .5 ? 2 : 4]();
    }
  ];

  function color(r, g, b) {
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  // Cosine interpolation
  function interpolation(a, b, t) {
    return (1 - cos(PI * t)) / 2 * (b - a) + a;
  }

  // Create a 1D Maximal Poisson Disc over [0, 1]
  var radius = 1 / eccentricity,
    radius2 = radius + radius;

  function createPoisson() {
    // domain is the set of points which are still available to pick from
    // D = union{ [d_i, d_i+1] | i is even }
    var domain = [radius, 1 - radius],
      measure = 1 - radius2,
      spline = [0, 1];
    while (measure) {
      var dart = measure * random(),
        i, l, interval, a, b, c, d;

      // Find where dart lies
      for (i = 0, l = domain.length, measure = 0; i < l; i += 2) {
        a = domain[i], b = domain[i + 1], interval = b - a;
        if (dart < measure + interval) {
          spline.push(dart += a - measure);
          break;
        }
        measure += interval;
      }
      c = dart - radius, d = dart + radius;

      for (i = domain.length - 1; i > 0; i -= 2) {
        l = i - 1, a = domain[l], b = domain[i];
        // c---d          c---d  Do nothing
        //   c-----d  c-----d    Move interior
        //   c--------------d    Delete interval
        //         c--d          Split interval
        //       a------b
        if (a >= c && a < d)
          if (b > d) domain[l] = d; // Move interior (Left case)
          else domain.splice(l, 2); // Delete interval
        else if (a < c && b > c)
          if (b <= d) domain[i] = c; // Move interior (Right case)
          else domain.splice(i, 0, c, d); // Split interval
      }

      for (i = 0, l = domain.length, measure = 0; i < l; i += 2)
        measure += domain[i + 1] - domain[i];
    }

    return spline.sort();
  }

  var container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.top = '0';
  container.style.left = '0';
  container.style.width = '100%';
  container.style.height = '0';
  container.style.overflow = 'visible';
  container.style.zIndex = '9999';

  // Confetto constructor
  function Confetto(theme) {
    this.frame = 0;
    this.outer = document.createElement('div');
    this.inner = document.createElement('div');
    this.outer.appendChild(this.inner);

    var outerStyle = this.outer.style,
      innerStyle = this.inner.style;
    outerStyle.position = 'absolute';
    outerStyle.width = (sizeMin + sizeMax * random()) + 'px';
    outerStyle.height = (sizeMin + sizeMax * random()) + 'px';
    innerStyle.width = '100%';
    innerStyle.height = '100%';
    innerStyle.backgroundColor = theme();

    outerStyle.perspective = '50px';
    outerStyle.transform = 'rotate(' + (360 * random()) + 'deg)';
    this.axis = 'rotate3D(' +
      cos(360 * random()) + ',' +
      cos(360 * random()) + ',0,';
    this.theta = 360 * random();
    this.dTheta = dThetaMin + dThetaMax * random();
    innerStyle.transform = this.axis + this.theta + 'deg)';

    this.x = $window.width() * random();
    this.y = -deviation;
    this.dx = sin(dxThetaMin + dxThetaMax * random());
    this.dy = dyMin + dyMax * random();
    outerStyle.left = this.x + 'px';
    outerStyle.top = this.y + 'px';

    // Create the periodic spline
    this.splineX = createPoisson();
    this.splineY = [];
    for (var i = 1, l = this.splineX.length - 1; i < l; ++i)
      this.splineY[i] = deviation * random();
    this.splineY[0] = this.splineY[l] = deviation * random();

    this.update = function (height, delta) {
      this.frame += delta;
      this.x += this.dx * delta;
      this.y += this.dy * delta;
      this.theta += this.dTheta * delta;

      // Compute spline and convert to polar
      var phi = this.frame % 7777 / 7777,
        i = 0,
        j = 1;
      while (phi >= this.splineX[j]) i = j++;
      var rho = interpolation(
        this.splineY[i],
        this.splineY[j],
        (phi - this.splineX[i]) / (this.splineX[j] - this.splineX[i])
      );
      phi *= PI2;

      outerStyle.left = this.x + rho * cos(phi) + 'px';
      outerStyle.top = this.y + rho * sin(phi) + 'px';
      innerStyle.transform = this.axis + this.theta + 'deg)';
      return this.y > height + deviation;
    };
  }


  function poof() {
    if (!frame) {
      // Append the container
      document.body.appendChild(container);

      // Add confetti

      var theme = colorThemes[onlyOnKonami ? colorThemes.length * random() | 0 : 0],
        count = 0;

      (function addConfetto() {

        if (onlyOnKonami && ++count > particles)
          return timer = undefined;

        if (isRunning) {
          var confetto = new Confetto(theme);
          confetti.push(confetto);

          container.appendChild(confetto.outer);
          timer = setTimeout(addConfetto, spread * random());
        }
      })(0);


      // Start the loop
      var prev = undefined;
      requestAnimationFrame(function loop(timestamp) {
        var delta = prev ? timestamp - prev : 0;
        prev = timestamp;
        var height = $window.height();

        for (var i = confetti.length - 1; i >= 0; --i) {
          if (confetti[i].update(height, delta)) {
            container.removeChild(confetti[i].outer);
            confetti.splice(i, 1);
          }
        }

        if (timer || confetti.length)
          return frame = requestAnimationFrame(loop);

        // Cleanup
        document.body.removeChild(container);
        frame = undefined;
      });
    }
  }

  $window.keydown(function (event) {
    pointer = konami[pointer] === event.which ?
      pointer + 1 :
      +(event.which === konami[0]);
    if (pointer === konami.length) {
      pointer = 0;
      poof();
    }
  });

  if (!onlyOnKonami) poof();
};
