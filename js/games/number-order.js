(function (global) {
  'use strict';

  var ROUND_COUNTS = [4, 5, 6];

  var state = {
    roundIndex: 0,
    numbers: [],
    nextExpected: 1,
    totalInRound: 4,
    isLocked: false,
    isCompleted: false,
    nextTimer: null
  };

  var callbacks = {
    onInstruction: function () {},
    onComplete: function () {}
  };

  var dom = {};

  function cacheDom() {
    dom.board = document.getElementById('number-board');
    dom.roundText = document.getElementById('number-round');
    dom.nextText = document.getElementById('number-next');
    dom.btnRestart = document.getElementById('btn-number-restart');
  }

  function shuffleArray(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function clearPendingTimer() {
    if (state.nextTimer !== null) {
      global.clearTimeout(state.nextTimer);
      state.nextTimer = null;
    }
  }

  function buildNumbers(count) {
    var arr = [];
    for (var i = 1; i <= count; i++) {
      arr.push(i);
    }
    return shuffleArray(arr);
  }

  function updateStatusUI() {
    dom.roundText.textContent = '關卡：' + (state.roundIndex + 1) + ' / ' + ROUND_COUNTS.length;
    if (state.nextExpected <= state.totalInRound) {
      dom.nextText.textContent = '下一個：' + state.nextExpected;
    } else {
      dom.nextText.textContent = '完成！';
    }
  }

  function renderBoard() {
    dom.board.className = 'number-board number-board-' + state.totalInRound;
    dom.board.innerHTML = '';

    for (var i = 0; i < state.numbers.length; i++) {
      (function (num) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'number-tile';
        btn.setAttribute('data-number', String(num));
        btn.setAttribute('aria-label', '數字 ' + num);
        btn.textContent = String(num);

        if (num < state.nextExpected) {
          btn.classList.add('is-done');
          btn.disabled = true;
        }

        btn.addEventListener('click', function () {
          handleNumberTap(num, btn);
        });

        dom.board.appendChild(btn);
      })(state.numbers[i]);
    }

    updateStatusUI();
  }

  function handleNumberTap(num, btnEl) {
    if (state.isLocked || state.isCompleted) {
      return;
    }

    global.AudioManager.unlock();

    if (num === state.nextExpected) {
      btnEl.classList.add('is-done');
      btnEl.disabled = true;
      state.nextExpected += 1;
      updateStatusUI();

      if (state.nextExpected > state.totalInRound) {
        if (state.roundIndex + 1 >= ROUND_COUNTS.length) {
          state.isCompleted = true;
          state.isLocked = true;
          global.AudioManager.playMatchChime();
          global.AudioManager.speak(String(num), 'num_' + num, false);

          clearPendingTimer();
          state.nextTimer = global.setTimeout(function () {
            state.nextTimer = null;
            state.isLocked = false;
            global.AudioManager.playCompleteChime();
            callbacks.onInstruction('做得好！你由細到大順序撳晒所有數字喇！', 'good_job', true);
            callbacks.onComplete('你成功完成晒 ' + ROUND_COUNTS.length + ' 關數字順序喇！');
          }, 4000);
        } else {
          state.isLocked = true;
          global.AudioManager.playMatchChime();
          global.AudioManager.speak('啱晒，準備下一關！', 'number_next', false);
          callbacks.onInstruction('啱晒！準備下一關⋯⋯', 'number_next', false);

          clearPendingTimer();
          state.nextTimer = global.setTimeout(function () {
            state.roundIndex += 1;
            state.totalInRound = ROUND_COUNTS[state.roundIndex];
            state.numbers = buildNumbers(state.totalInRound);
            state.nextExpected = 1;
            state.isLocked = false;
            state.nextTimer = null;
            renderBoard();
            callbacks.onInstruction('請由 1 開始，順序撳到 ' + state.totalInRound + '。', 'number_intro', false);
          }, 1200);
        }
      } else {
        global.AudioManager.playTapChime();
        global.AudioManager.speak(String(num), 'num_' + num, false);
      }
      return;
    }

    global.AudioManager.playSoftNeutralChime();
    global.AudioManager.speak('試下搵數字 ' + state.nextExpected + ' 呀', 'try_again', false);
  }

  function startNewGame(shouldSpeakIntro) {
    clearPendingTimer();
    state.roundIndex = 0;
    state.totalInRound = ROUND_COUNTS[0];
    state.numbers = buildNumbers(state.totalInRound);
    state.nextExpected = 1;
    state.isLocked = false;
    state.isCompleted = false;

    renderBoard();
    callbacks.onInstruction('請由 1 開始，由細到大順序撳出數字。', 'number_intro', shouldSpeakIntro);
  }

  function stop() {
    clearPendingTimer();
    state.isLocked = false;
  }

  function bindEvents() {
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
    }
    bindEvents();
  }

  global.NumberOrderGame = {
    init: init,
    start: startNewGame,
    stop: stop
  };
})(window);
