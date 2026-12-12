(function (global) {
  'use strict';

  var QUESTIONS = [
    {
      promptEmoji: '🌧️',
      promptTitle: '落雨啦',
      question: '出街要攞乜嘢呀？',
      options: [
        { id: 'umbrella', label: '雨遮', emoji: '☂️', image: './assets/images/umbrella.jpg', isCorrect: true },
        { id: 'banana', label: '香蕉', emoji: '🍌', image: './assets/images/banana.jpg', isCorrect: false },
        { id: 'clock', label: '時鐘', emoji: '🕰️', image: './assets/images/clock.jpg', isCorrect: false },
        { id: 'book', label: '書本', emoji: '📖', image: './assets/images/book.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '😁',
      promptTitle: '朝早刷牙',
      question: '刷牙要用乜嘢呀？',
      options: [
        { id: 'toothbrush', label: '牙刷', emoji: '🪥', image: './assets/images/toothbrush.jpg', isCorrect: true },
        { id: 'apple', label: '蘋果', emoji: '🍎', image: './assets/images/apple.jpg', isCorrect: false },
        { id: 'shoes', label: '波鞋', emoji: '👟', image: './assets/images/shoes.jpg', isCorrect: false },
        { id: 'bus', label: '巴士', emoji: '🚌', image: './assets/images/bus.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '🍚',
      promptTitle: '食飯時間',
      question: '食飯要用乜嘢夾餸呀？',
      options: [
        { id: 'chopsticks', label: '筷子', emoji: '🥢', image: './assets/images/chopsticks.jpg', isCorrect: true },
        { id: 'glasses', label: '眼鏡', emoji: '👓', image: './assets/images/glasses.jpg', isCorrect: false },
        { id: 'flower', label: '花朵', emoji: '🌸', image: './assets/images/flower.jpg', isCorrect: false },
        { id: 'bed', label: '睡床', emoji: '🛏️', image: './assets/images/bed.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '🫖',
      promptTitle: '去茶樓飲茶',
      question: '要用乜嘢裝熱茶呀？',
      options: [
        { id: 'tea', label: '茶杯', emoji: '🍵', image: './assets/images/tea.jpg', isCorrect: true },
        { id: 'shirt', label: '上衣', emoji: '👕', image: './assets/images/shirt.jpg', isCorrect: false },
        { id: 'car', label: '私家車', emoji: '🚗', image: './assets/images/car.jpg', isCorrect: false },
        { id: 'orange', label: '橙', emoji: './assets/images/orange.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '😴',
      promptTitle: '夜晚瞓覺',
      question: '瞓覺要瞓喺邊度呀？',
      options: [
        { id: 'bed', label: '睡床', emoji: '🛏️', image: './assets/images/bed.jpg', isCorrect: true },
        { id: 'umbrella', label: '雨遮', emoji: '☂️', image: './assets/images/umbrella.jpg', isCorrect: false },
        { id: 'watermelon', label: '西瓜', emoji: '🍉', image: './assets/images/watermelon.jpg', isCorrect: false },
        { id: 'train', label: '火車', emoji: '🚆', image: './assets/images/train.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '📰',
      promptTitle: '睇報紙',
      question: '睇得清楚啲要戴乜嘢呀？',
      options: [
        { id: 'glasses', label: '眼鏡', emoji: '👓', image: './assets/images/glasses.jpg', isCorrect: true },
        { id: 'bread', label: '麵包', emoji: '🍞', image: './assets/images/bread.jpg', isCorrect: false },
        { id: 'cat', label: '貓仔', emoji: '🐱', image: './assets/images/cat.jpg', isCorrect: false },
        { id: 'cup', label: '水杯', emoji: '🥤', image: './assets/images/cup.jpg', isCorrect: false }
      ]
    }
  ];

  var TOTAL_ROUNDS = 5;

  var state = {
    roundList: [],
    roundIndex: 0,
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
    dom.roundText = document.getElementById('everyday-round');
    dom.promptEmoji = document.getElementById('everyday-prompt-emoji');
    dom.promptTitle = document.getElementById('everyday-prompt-title');
    dom.promptQuestion = document.getElementById('everyday-prompt-question');
    dom.board = document.getElementById('everyday-board');
    dom.btnRestart = document.getElementById('btn-everyday-restart');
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

  function renderQuestion() {
    var q = state.roundList[state.roundIndex];
    dom.roundText.textContent = '題目：' + (state.roundIndex + 1) + ' / ' + TOTAL_ROUNDS;
    dom.promptEmoji.textContent = q.promptEmoji;
    dom.promptTitle.textContent = q.promptTitle;
    dom.promptQuestion.textContent = q.question;

    dom.board.innerHTML = '';
    var shuffledOptions = shuffleArray(q.options);

    for (var i = 0; i < shuffledOptions.length; i++) {
      (function (opt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'odd-card';
        btn.setAttribute('aria-label', opt.label);

        var emojiFallback = document.createElement('div');
        emojiFallback.className = 'card-emoji-fallback is-hidden';
        emojiFallback.setAttribute('aria-hidden', 'true');
        emojiFallback.textContent = opt.emoji;

        var img = document.createElement('img');
        img.className = 'card-image';
        img.alt = opt.label;
        img.src = opt.image;
        img.addEventListener('error', function () {
          img.classList.add('is-hidden');
          emojiFallback.classList.remove('is-hidden');
        });

        var label = document.createElement('div');
        label.className = 'card-label';
        label.textContent = opt.label;

        btn.appendChild(img);
        btn.appendChild(emojiFallback);
        btn.appendChild(label);

        btn.addEventListener('click', function () {
          handleOptionTap(opt, btn);
        });

        dom.board.appendChild(btn);
      })(shuffledOptions[i]);
    }
  }

  function handleOptionTap(opt, btnEl) {
    if (state.isLocked || state.isCompleted) {
      return;
    }

    global.AudioManager.unlock();

    if (opt.isCorrect) {
      state.isLocked = true;
      btnEl.classList.add('is-correct');

      if (state.roundIndex + 1 >= TOTAL_ROUNDS) {
        state.isCompleted = true;
        global.AudioManager.playCompleteChime();
        callbacks.onInstruction('做得好！你答晒所有生活配對題目啦！', 'good_job', false);
        global.AudioManager.speak('做得好！', 'good_job', true);
        callbacks.onComplete('你成功完成晒 ' + TOTAL_ROUNDS + ' 題生活配對啦！');
      } else {
        global.AudioManager.playMatchChime();
        global.AudioManager.speak('答啱啦，係' + opt.label, 'everyday_correct', false);
        callbacks.onInstruction('答啱啦！係「' + opt.label + '」，好叻呀！', 'everyday_correct', false);

        clearPendingTimer();
        state.nextTimer = global.setTimeout(function () {
          state.roundIndex += 1;
          state.isLocked = false;
          state.nextTimer = null;
          renderQuestion();
          var nextQ = state.roundList[state.roundIndex];
          callbacks.onInstruction(nextQ.promptTitle + '，' + nextQ.question, 'everyday_intro', false);
        }, 1400);
      }
      return;
    }

    btnEl.classList.add('is-gentle-wrong');
    global.AudioManager.playSoftNeutralChime();
    global.AudioManager.speak(opt.label + '，試下揀另一樣呀', 'try_again', false);
  }

  function startNewGame(shouldSpeakIntro) {
    clearPendingTimer();
    state.roundList = shuffleArray(QUESTIONS).slice(0, TOTAL_ROUNDS);
    state.roundIndex = 0;
    state.isLocked = false;
    state.isCompleted = false;

    renderQuestion();
    var firstQ = state.roundList[0];
    callbacks.onInstruction(firstQ.promptTitle + '，' + firstQ.question, 'everyday_intro', shouldSpeakIntro);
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

  global.EverydayMatchGame = {
    init: init,
    start: startNewGame,
    stop: stop
  };
})(window);
