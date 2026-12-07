(function (global) {
  'use strict';

  var COLORS = [
    { id: 'red', label: '紅色', shape: 'circle', tone: 329.63 },
    { id: 'blue', label: '藍色', shape: 'square', tone: 392.00 },
    { id: 'yellow', label: '黃色', shape: 'star', tone: 493.88 },
    { id: 'green', label: '綠色', shape: 'triangle', tone: 587.33 }
  ];

  var ROUND_LENGTHS = [2, 3, 4];
  var STEP_DURATION_MS = 1000;
  var LIT_DURATION_MS = 720;

  var state = {
    roundIndex: 0,
    sequence: [],
    userStep: 0,
    isPlayingSequence: false,
    isCompleted: false,
    timers: []
  };

  var callbacks = {
    onInstruction: function () {},
    onComplete: function () {},
    onGoHome: function () {}
  };

  var dom = {};

  function cacheDom() {
    dom.board = document.getElementById('colour-board');
    dom.roundText = document.getElementById('colour-round');
    dom.stepText = document.getElementById('colour-step');
    dom.btnReplaySeq = document.getElementById('btn-colour-replay');
    dom.btnRestart = document.getElementById('btn-colour-restart');
  }

  function clearTimers() {
    for (var i = 0; i < state.timers.length; i++) {
      global.clearTimeout(state.timers[i]);
    }
    state.timers = [];
  }

  function createShapeSvg(shape) {
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('class', 'colour-shape-svg');
    svg.setAttribute('aria-hidden', 'true');

    var el;
    if (shape === 'circle') {
      el = document.createElementNS(svgNS, 'circle');
      el.setAttribute('cx', '50');
      el.setAttribute('cy', '50');
      el.setAttribute('r', '38');
    } else if (shape === 'square') {
      el = document.createElementNS(svgNS, 'rect');
      el.setAttribute('x', '14');
      el.setAttribute('y', '14');
      el.setAttribute('width', '72');
      el.setAttribute('height', '72');
      el.setAttribute('rx', '10');
    } else if (shape === 'triangle') {
      el = document.createElementNS(svgNS, 'polygon');
      el.setAttribute('points', '50,12 88,84 12,84');
    } else {
      el = document.createElementNS(svgNS, 'polygon');
      el.setAttribute('points', '50,8 61,36 91,38 68,57 75,86 50,70 25,86 32,57 9,38 39,36');
    }
    el.setAttribute('fill', 'currentColor');
    svg.appendChild(el);
    return svg;
  }

  function renderBoard() {
    dom.board.innerHTML = '';
    for (var i = 0; i < COLORS.length; i++) {
      (function (colorObj, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'colour-tile colour-tile-' + colorObj.id;
        btn.setAttribute('data-color-index', String(idx));
        btn.setAttribute('aria-label', colorObj.label);

        btn.appendChild(createShapeSvg(colorObj.shape));

        var label = document.createElement('span');
        label.className = 'colour-label';
        label.textContent = colorObj.label;
        btn.appendChild(label);

        btn.addEventListener('click', function () {
          handleTileTap(idx);
        });

        dom.board.appendChild(btn);
      })(COLORS[i], i);
    }
  }

  function updateStatusUI() {
    var totalRounds = ROUND_LENGTHS.length;
    var seqLen = state.sequence.length;
    dom.roundText.textContent = '關卡：' + (state.roundIndex + 1) + ' / ' + totalRounds;
    dom.stepText.textContent = '進度：' + state.userStep + ' / ' + seqLen;
  }

  function setTileLit(colorIdx, lit) {
    var tile = dom.board.querySelector('[data-color-index="' + colorIdx + '"]');
    if (!tile) {
      return;
    }
    if (lit) {
      tile.classList.add('is-lit');
    } else {
      tile.classList.remove('is-lit');
    }
  }

  function clearAllLit() {
    var tiles = dom.board.querySelectorAll('.colour-tile');
    for (var i = 0; i < tiles.length; i++) {
      tiles[i].classList.remove('is-lit');
    }
  }

  function generateSequence(length) {
    var seq = [];
    for (var i = 0; i < length; i++) {
      seq.push(Math.floor(Math.random() * COLORS.length));
    }
    return seq;
  }

  function playSequence() {
    clearTimers();
    clearAllLit();
    state.isPlayingSequence = true;
    state.userStep = 0;
    updateStatusUI();

    callbacks.onInstruction('請留心睇顏色同形狀嘅次序⋯⋯', 'colour_watch', false);

    for (var i = 0; i < state.sequence.length; i++) {
      (function (stepIdx) {
        var colorIdx = state.sequence[stepIdx];
        var startMs = 350 + stepIdx * STEP_DURATION_MS;

        var onTimer = global.setTimeout(function () {
          setTileLit(colorIdx, true);
          global.AudioManager.playTone(COLORS[colorIdx].tone, 0, 0.35, 0.14, 'sine');
        }, startMs);

        var offTimer = global.setTimeout(function () {
          setTileLit(colorIdx, false);
        }, startMs + LIT_DURATION_MS);

        state.timers.push(onTimer, offTimer);
      })(i);
    }

    var finishMs = 350 + state.sequence.length * STEP_DURATION_MS;
    var doneTimer = global.setTimeout(function () {
      state.isPlayingSequence = false;
      callbacks.onInstruction('到你啦！請跟住剛才嘅次序撳出嚟。', 'colour_your_turn', false);
    }, finishMs);
    state.timers.push(doneTimer);
  }

  function handleTileTap(colorIdx) {
    if (state.isPlayingSequence || state.isCompleted) {
      return;
    }

    global.AudioManager.unlock();
    var colorObj = COLORS[colorIdx];
    setTileLit(colorIdx, true);
    global.AudioManager.playTone(colorObj.tone, 0, 0.22, 0.14, 'sine');

    var unlitTimer = global.setTimeout(function () {
      setTileLit(colorIdx, false);
    }, 280);
    state.timers.push(unlitTimer);

    var expectedIdx = state.sequence[state.userStep];
    if (colorIdx === expectedIdx) {
      state.userStep += 1;
      updateStatusUI();
      global.AudioManager.speak(colorObj.label, colorObj.id, false);

      if (state.userStep >= state.sequence.length) {
        if (state.roundIndex + 1 >= ROUND_LENGTHS.length) {
          state.isCompleted = true;
          global.AudioManager.playCompleteChime();
          callbacks.onInstruction('做得好！你記晒所有顏色次序啦！', 'good_job', false);
          global.AudioManager.speak('做得好！', 'good_job', true);
          callbacks.onComplete('你成功完成晒 ' + ROUND_LENGTHS.length + ' 關顏色順序啦！');
        } else {
          state.isPlayingSequence = true;
          global.AudioManager.playMatchChime();
          callbacks.onInstruction('啱晒！準備下一關（多一個顏色）⋯⋯', 'colour_next', false);
          var nextTimer = global.setTimeout(function () {
            state.roundIndex += 1;
            state.sequence = generateSequence(ROUND_LENGTHS[state.roundIndex]);
            playSequence();
          }, 1200);
          state.timers.push(nextTimer);
        }
      }
      return;
    }

    // Gentle retry: no harsh buzzer, replay the current sequence
    state.isPlayingSequence = true;
    state.userStep = 0;
    updateStatusUI();
    global.AudioManager.playSoftNeutralChime();
    global.AudioManager.speak('唔緊要，再睇一次次序啦', 'try_again', false);
    callbacks.onInstruction('唔緊要，我哋再睇一次次序啦！', 'try_again', false);

    var retryTimer = global.setTimeout(function () {
      playSequence();
    }, 1100);
    state.timers.push(retryTimer);
  }

  function startNewGame(shouldSpeakIntro) {
    clearTimers();
    state.roundIndex = 0;
    state.sequence = generateSequence(ROUND_LENGTHS[0]);
    state.userStep = 0;
    state.isCompleted = false;
    renderBoard();
    updateStatusUI();

    if (shouldSpeakIntro) {
      global.AudioManager.speak('請留心睇顏色同形狀嘅次序', 'colour_watch', true);
    }
    playSequence();
  }

  function stop() {
    clearTimers();
    clearAllLit();
    state.isPlayingSequence = false;
  }

  function bindEvents() {
    dom.btnReplaySeq.addEventListener('click', function () {
      if (state.isCompleted) {
        return;
      }
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      playSequence();
    });

    dom.btnRestart.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      startNewGame(true);
    });
  }

  function init(options) {
    cacheDom();
    if (options) {
      if (options.onInstruction) { callbacks.onInstruction = options.onInstruction; }
      if (options.onComplete) { callbacks.onComplete = options.onComplete; }
      if (options.onGoHome) { callbacks.onGoHome = options.onGoHome; }
    }
    renderBoard();
    bindEvents();
  }

  global.ColourSequenceGame = {
    init: init,
    start: startNewGame,
    stop: stop
  };
})(window);
