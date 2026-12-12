(function (global) {
  'use strict';

  var FRUITS = [
    { id: 'apple', label: '蘋果', emoji: '🍎', image: './assets/images/apple.jpg' },
    { id: 'banana', label: '香蕉', emoji: '🍌', image: './assets/images/banana.jpg' },
    { id: 'orange', label: '橙', emoji: '🍊', image: './assets/images/orange.jpg' },
    { id: 'watermelon', label: '西瓜', emoji: '🍉', image: './assets/images/watermelon.jpg' },
    { id: 'grape', label: '提子', emoji: '🍇', image: './assets/images/grape.jpg' },
    { id: 'strawberry', label: '士多啤梨', emoji: '🍓', image: './assets/images/strawberry.jpg' }
  ];

  var DIFFICULTY_PAIRS = {
    easy: 2,
    medium: 3,
    hard: 4
  };

  var MISMATCH_DELAY_MS = 1800;

  var state = {
    difficulty: 'easy',
    cards: [],
    flippedIndices: [],
    matchedPairs: 0,
    totalPairs: 2,
    moves: 0,
    isLocked: false,
    mismatchTimer: null,
    isCompleted: false
  };

  var callbacks = {
    onInstruction: function () {},
    onComplete: function () {},
    onDifficultyChange: function () {},
    onGoHome: function () {}
  };

  var dom = {};

  function cacheDom() {
    dom.board = document.getElementById('memory-board');
    dom.moves = document.getElementById('memory-moves');
    dom.pairs = document.getElementById('memory-pairs');
    dom.completePanel = document.getElementById('memory-complete');
    dom.completeDesc = document.getElementById('memory-complete-desc');
    dom.btnRestart = document.getElementById('btn-memory-restart');
    dom.btnPlayAgain = document.getElementById('btn-memory-play-again');
    dom.btnGoHome = document.getElementById('btn-memory-go-home');
    dom.diffButtons = document.querySelectorAll('#view-memory-match .btn-diff');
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
    if (state.mismatchTimer !== null) {
      global.clearTimeout(state.mismatchTimer);
      state.mismatchTimer = null;
    }
  }

  function buildDeck(pairCount) {
    var chosen = shuffleArray(FRUITS).slice(0, pairCount);
    var deck = [];
    for (var i = 0; i < chosen.length; i++) {
      var fruit = chosen[i];
      deck.push({
        uid: fruit.id + '_a_' + i,
        id: fruit.id,
        label: fruit.label,
        emoji: fruit.emoji,
        image: fruit.image,
        flipped: false,
        matched: false
      });
      deck.push({
        uid: fruit.id + '_b_' + i,
        id: fruit.id,
        label: fruit.label,
        emoji: fruit.emoji,
        image: fruit.image,
        flipped: false,
        matched: false
      });
    }
    return shuffleArray(deck);
  }

  function updateDifficultyButtons() {
    for (var i = 0; i < dom.diffButtons.length; i++) {
      var btn = dom.diffButtons[i];
      var diff = btn.getAttribute('data-difficulty');
      if (diff === state.difficulty) {
        btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('is-selected');
        btn.setAttribute('aria-pressed', 'false');
      }
    }
  }

  function updateStatusUI() {
    dom.moves.textContent = '步數：' + state.moves;
    dom.pairs.textContent = '配對：' + state.matchedPairs + ' / ' + state.totalPairs;
  }

  function createCardElement(card, index) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'memory-card';
    btn.setAttribute('data-index', String(index));
    btn.setAttribute('role', 'gridcell');

    if (card.matched) {
      btn.classList.add('is-flipped', 'is-matched', 'is-locked');
      btn.setAttribute('aria-label', card.label + '，已配對');
      btn.disabled = true;
    } else if (card.flipped) {
      btn.classList.add('is-flipped');
      btn.setAttribute('aria-label', card.label + '，已翻開');
    } else {
      btn.setAttribute('aria-label', '第 ' + (index + 1) + ' 張牌，未翻開');
    }

    if (card.flipped || card.matched) {
      var face = document.createElement('div');
      face.className = 'card-face';

      var emojiFallback = document.createElement('div');
      emojiFallback.className = 'card-emoji-fallback is-hidden';
      emojiFallback.setAttribute('aria-hidden', 'true');
      emojiFallback.textContent = card.emoji;

      var img = document.createElement('img');
      img.className = 'card-image';
      img.alt = card.label;
      img.addEventListener('error', function () {
        img.classList.add('is-hidden');
        emojiFallback.classList.remove('is-hidden');
      });
      img.src = card.image;

      var label = document.createElement('div');
      label.className = 'card-label';
      label.textContent = card.label;

      face.appendChild(img);
      face.appendChild(emojiFallback);
      face.appendChild(label);
      btn.appendChild(face);
    } else {
      var mark = document.createElement('div');
      mark.className = 'card-back-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '❓';

      var backText = document.createElement('div');
      backText.className = 'card-back-text';
      backText.textContent = '撳呢度翻牌';

      btn.appendChild(mark);
      btn.appendChild(backText);
    }

    btn.addEventListener('click', function () {
      handleCardTap(index);
    });

    return btn;
  }

  function renderBoard() {
    var totalCards = state.totalPairs * 2;
    dom.board.className = 'memory-board memory-board-' + totalCards;
    dom.board.innerHTML = '';

    for (var i = 0; i < state.cards.length; i++) {
      dom.board.appendChild(createCardElement(state.cards[i], i));
    }

    updateStatusUI();
  }

  function handleCardTap(index) {
    if (state.isLocked || state.isCompleted) {
      return;
    }

    var card = state.cards[index];
    if (!card || card.flipped || card.matched) {
      return;
    }

    global.AudioManager.unlock();

    card.flipped = true;
    state.flippedIndices.push(index);

    if (state.flippedIndices.length === 1) {
      global.AudioManager.playTapChime();
      global.AudioManager.speak(card.label, card.id, false);
      renderBoard();
      return;
    }

    // Second card flipped
    state.moves += 1;
    var firstIdx = state.flippedIndices[0];
    var secondIdx = state.flippedIndices[1];
    var firstCard = state.cards[firstIdx];
    var secondCard = state.cards[secondIdx];

    if (firstCard.id === secondCard.id) {
      firstCard.matched = true;
      secondCard.matched = true;
      state.matchedPairs += 1;
      state.flippedIndices = [];

      if (state.matchedPairs >= state.totalPairs) {
        state.isCompleted = true;
        state.isLocked = true;
        renderBoard();
        global.AudioManager.playMatchChime();
        global.AudioManager.speak('配對成功，' + card.label, 'memory_match_found', false);
        var winText = '做得好！你用咗 ' + state.moves + ' 步完成配對啦！';
        dom.completeDesc.textContent = winText;
        callbacks.onComplete(state.moves);

        clearPendingTimer();
        state.mismatchTimer = global.setTimeout(function () {
          state.mismatchTimer = null;
          state.isLocked = false;
          global.AudioManager.playCompleteChime();
          dom.completePanel.classList.remove('is-hidden');
          callbacks.onInstruction('做得好！你成功配對晒所有生果啦！', 'good_job', true);
        }, 1000);
      } else {
        renderBoard();
        global.AudioManager.playMatchChime();
        global.AudioManager.speak('配對成功，' + card.label, 'memory_match_found', false);
      }
      return;
    }

    // Non-matching pair: stay visible for 1.8s, ignore extra taps during delay
    state.isLocked = true;
    renderBoard();
    global.AudioManager.playSoftNeutralChime();
    global.AudioManager.speak(card.label, card.id, false);

    clearPendingTimer();
    state.mismatchTimer = global.setTimeout(function () {
      firstCard.flipped = false;
      secondCard.flipped = false;
      state.flippedIndices = [];
      state.isLocked = false;
      state.mismatchTimer = null;
      renderBoard();
    }, MISMATCH_DELAY_MS);
  }

  function startNewGame(difficulty, shouldSpeakIntro) {
    clearPendingTimer();

    if (difficulty && DIFFICULTY_PAIRS[difficulty]) {
      state.difficulty = difficulty;
    }

    state.totalPairs = DIFFICULTY_PAIRS[state.difficulty] || 2;
    state.cards = buildDeck(state.totalPairs);
    state.flippedIndices = [];
    state.matchedPairs = 0;
    state.moves = 0;
    state.isLocked = false;
    state.isCompleted = false;

    dom.completePanel.classList.add('is-hidden');
    updateDifficultyButtons();
    renderBoard();

    var introText = '請翻開兩張一樣嘅生果牌，慢慢嚟，唔使急。';
    callbacks.onInstruction(introText, 'memory_intro', shouldSpeakIntro);
  }

  function stop() {
    clearPendingTimer();
    state.isLocked = false;
    if (dom.completePanel) {
      dom.completePanel.classList.add('is-hidden');
    }
  }

  function bindEvents() {
    for (var i = 0; i < dom.diffButtons.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          global.AudioManager.unlock();
          global.AudioManager.playTapChime();
          var diff = btn.getAttribute('data-difficulty');
          callbacks.onDifficultyChange(diff);
          startNewGame(diff, true);
        });
      })(dom.diffButtons[i]);
    }

    dom.btnRestart.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      startNewGame(state.difficulty, true);
    });

    dom.btnPlayAgain.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      startNewGame(state.difficulty, true);
    });

    dom.btnGoHome.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      stop();
      callbacks.onGoHome();
    });
  }

  function init(options) {
    cacheDom();
    if (options) {
      if (options.onInstruction) { callbacks.onInstruction = options.onInstruction; }
      if (options.onComplete) { callbacks.onComplete = options.onComplete; }
      if (options.onDifficultyChange) { callbacks.onDifficultyChange = options.onDifficultyChange; }
      if (options.onGoHome) { callbacks.onGoHome = options.onGoHome; }
      if (options.initialDifficulty && DIFFICULTY_PAIRS[options.initialDifficulty]) {
        state.difficulty = options.initialDifficulty;
      }
    }
    bindEvents();
  }

  global.MemoryMatchGame = {
    init: init,
    start: startNewGame,
    stop: stop
  };
})(window);
