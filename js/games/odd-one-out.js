(function (global) {
  'use strict';

  var PUZZLES = [
    {
      hint: '有三樣係生果，邊一樣唔同類？',
      items: [
        { id: 'apple', label: '蘋果', emoji: '🍎', image: './assets/images/apple.jpg', isOdd: false },
        { id: 'banana', label: '香蕉', emoji: '🍌', image: './assets/images/banana.jpg', isOdd: false },
        { id: 'orange', label: '橙', emoji: '🍊', image: './assets/images/orange.jpg', isOdd: false },
        { id: 'bus', label: '巴士', emoji: '🚌', image: './assets/images/bus.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係動物，邊一樣唔同類？',
      items: [
        { id: 'cat', label: '貓仔', emoji: '🐱', image: './assets/images/cat.jpg', isOdd: false },
        { id: 'dog', label: '狗仔', emoji: '🐶', image: './assets/images/dog.jpg', isOdd: false },
        { id: 'bird', label: '雀仔', emoji: '🐦', image: './assets/images/bird.jpg', isOdd: false },
        { id: 'cup', label: '水杯', emoji: '🥤', image: './assets/images/cup.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係衫褲鞋襪，邊一樣唔同類？',
      items: [
        { id: 'shirt', label: '上衣', emoji: '👕', image: './assets/images/shirt.jpg', isOdd: false },
        { id: 'pants', label: '長褲', emoji: '👖', image: './assets/images/pants.jpg', isOdd: false },
        { id: 'shoes', label: '波鞋', emoji: '👟', image: './assets/images/shoes.jpg', isOdd: false },
        { id: 'watermelon', label: '西瓜', emoji: '🍉', image: './assets/images/watermelon.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係交通工具，邊一樣唔同類？',
      items: [
        { id: 'car', label: '私家車', emoji: '🚗', image: './assets/images/car.jpg', isOdd: false },
        { id: 'train', label: '火車', emoji: '🚆', image: './assets/images/train.jpg', isOdd: false },
        { id: 'plane', label: '飛機', emoji: '✈️', image: './assets/images/plane.jpg', isOdd: false },
        { id: 'flower', label: '花朵', emoji: '🌸', image: './assets/images/flower.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係飲品食物，邊一樣唔同類？',
      items: [
        { id: 'tea', label: '熱茶', emoji: '🍵', image: './assets/images/tea.jpg', isOdd: false },
        { id: 'bread', label: '麵包', emoji: '🍞', image: './assets/images/bread.jpg', isOdd: false },
        { id: 'rice', label: '白飯', emoji: '🍚', image: './assets/images/rice.jpg', isOdd: false },
        { id: 'umbrella', label: '雨遮', emoji: '☂️', image: './assets/images/umbrella.jpg', isOdd: true }
      ]
    }
  ];

  var TOTAL_ROUNDS = 5;

  var state = {
    roundList: [],
    roundIndex: 0,
    currentItems: [],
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
    dom.board = document.getElementById('odd-board');
    dom.roundText = document.getElementById('odd-round');
    dom.btnRestart = document.getElementById('btn-odd-restart');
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

  function updateStatusUI() {
    dom.roundText.textContent = '題目：' + (state.roundIndex + 1) + ' / ' + TOTAL_ROUNDS;
  }

  function renderBoard() {
    dom.board.innerHTML = '';
    var puzzle = state.roundList[state.roundIndex];
    state.currentItems = shuffleArray(puzzle.items);

    for (var i = 0; i < state.currentItems.length; i++) {
      (function (item, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'odd-card';
        btn.setAttribute('data-index', String(idx));
        btn.setAttribute('aria-label', item.label);

        var emojiFallback = document.createElement('div');
        emojiFallback.className = 'card-emoji-fallback is-hidden';
        emojiFallback.setAttribute('aria-hidden', 'true');
        emojiFallback.textContent = item.emoji;

        var img = document.createElement('img');
        img.className = 'card-image';
        img.alt = item.label;
        img.src = item.image;
        img.addEventListener('error', function () {
          img.classList.add('is-hidden');
          emojiFallback.classList.remove('is-hidden');
        });

        var label = document.createElement('div');
        label.className = 'card-label';
        label.textContent = item.label;

        btn.appendChild(img);
        btn.appendChild(emojiFallback);
        btn.appendChild(label);

        btn.addEventListener('click', function () {
          handleItemTap(item, btn);
        });

        dom.board.appendChild(btn);
      })(state.currentItems[i], i);
    }

    updateStatusUI();
  }

  function handleItemTap(item, btnEl) {
    if (state.isLocked || state.isCompleted) {
      return;
    }

    global.AudioManager.unlock();

    if (item.isOdd) {
      state.isLocked = true;
      btnEl.classList.add('is-correct');

      if (state.roundIndex + 1 >= TOTAL_ROUNDS) {
        state.isCompleted = true;
        global.AudioManager.playCompleteChime();
        callbacks.onInstruction('做得好！你搵晒所有唔同類嘅物件啦！', 'good_job', false);
        global.AudioManager.speak('做得好！', 'good_job', true);
        callbacks.onComplete('你成功完成晒 ' + TOTAL_ROUNDS + ' 題分類練習啦！');
      } else {
        global.AudioManager.playMatchChime();
        global.AudioManager.speak('答啱啦，' + item.label + '唔同類！', 'odd_correct', false);
        callbacks.onInstruction('答啱啦！「' + item.label + '」的確唔同類，好眼力！', 'odd_correct', false);

        clearPendingTimer();
        state.nextTimer = global.setTimeout(function () {
          state.roundIndex += 1;
          state.isLocked = false;
          state.nextTimer = null;
          renderBoard();
          var nextPuzzle = state.roundList[state.roundIndex];
          callbacks.onInstruction(nextPuzzle.hint, 'odd_intro', false);
        }, 1400);
      }
      return;
    }

    btnEl.classList.add('is-gentle-wrong');
    global.AudioManager.playSoftNeutralChime();
    global.AudioManager.speak(item.label + '，試下揀另一張呀', 'try_again', false);
  }

  function startNewGame(shouldSpeakIntro) {
    clearPendingTimer();
    state.roundList = shuffleArray(PUZZLES).slice(0, TOTAL_ROUNDS);
    state.roundIndex = 0;
    state.isLocked = false;
    state.isCompleted = false;

    renderBoard();
    var firstPuzzle = state.roundList[0];
    callbacks.onInstruction(firstPuzzle.hint, 'odd_intro', shouldSpeakIntro);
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

  global.OddOneOutGame = {
    init: init,
    start: startNewGame,
    stop: stop
  };
})(window);
