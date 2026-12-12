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
        { id: 'orange', label: '橙', emoji: '🍊', image: './assets/images/orange.jpg', isCorrect: false }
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
    },
    {
      promptEmoji: '🧼',
      promptTitle: '返到屋企洗手',
      question: '洗手要用乜嘢呀？',
      options: [
        { id: 'soap', label: '番梘', emoji: '🧼', image: './assets/images/soap.jpg', isCorrect: true },
        { id: 'key', label: '鎖匙', emoji: '🔑', image: './assets/images/key.jpg', isCorrect: false },
        { id: 'grape', label: '提子', emoji: '🍇', image: './assets/images/grape.jpg', isCorrect: false },
        { id: 'watch', label: '手錶', emoji: '⌚', image: './assets/images/watch.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '🚪',
      promptTitle: '出街鎖門',
      question: '鎖門要用乜嘢呀？',
      options: [
        { id: 'key', label: '鎖匙', emoji: '🔑', image: './assets/images/key.jpg', isCorrect: true },
        { id: 'towel', label: '毛巾', emoji: '🧻', image: './assets/images/towel.jpg', isCorrect: false },
        { id: 'bowl', label: '飯碗', emoji: '🥣', image: './assets/images/bowl.jpg', isCorrect: false },
        { id: 'hat', label: '帽', emoji: '🧢', image: './assets/images/hat.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '❄️',
      promptTitle: '天氣凍啦',
      question: '出街要著乜嘢保暖呀？',
      options: [
        { id: 'coat', label: '外套', emoji: '🧥', image: './assets/images/coat.jpg', isCorrect: true },
        { id: 'strawberry', label: '士多啤梨', emoji: '🍓', image: './assets/images/strawberry.jpg', isCorrect: false },
        { id: 'pen', label: '原子筆', emoji: '🖊️', image: './assets/images/pen.jpg', isCorrect: false },
        { id: 'phone', label: '電話', emoji: '📱', image: './assets/images/phone.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '🥬',
      promptTitle: '去街市買餸',
      question: '買完餸要用乜嘢裝返屋企呀？',
      options: [
        { id: 'bag', label: '環保袋', emoji: '🛍️', image: './assets/images/bag.jpg', isCorrect: true },
        { id: 'scissors', label: '較剪', emoji: '✂️', image: './assets/images/scissors.jpg', isCorrect: false },
        { id: 'dog', label: '狗仔', emoji: '🐶', image: './assets/images/dog.jpg', isCorrect: false },
        { id: 'rice', label: '白飯', emoji: '🍚', image: './assets/images/rice.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '✍️',
      promptTitle: '寫低電話號碼',
      question: '寫字要用乜嘢呀？',
      options: [
        { id: 'pen', label: '原子筆', emoji: '🖊️', image: './assets/images/pen.jpg', isCorrect: true },
        { id: 'spoon', label: '湯匙', emoji: '🥄', image: './assets/images/spoon.jpg', isCorrect: false },
        { id: 'shoes', label: '波鞋', emoji: '👟', image: './assets/images/shoes.jpg', isCorrect: false },
        { id: 'orange', label: '橙', emoji: '🍊', image: './assets/images/orange.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '⏰',
      promptTitle: '想知依家幾點',
      question: '可以睇乜嘢知時間呀？',
      options: [
        { id: 'watch', label: '手錶', emoji: '⌚', image: './assets/images/watch.jpg', isCorrect: true },
        { id: 'bread', label: '麵包', emoji: '🍞', image: './assets/images/bread.jpg', isCorrect: false },
        { id: 'umbrella', label: '雨遮', emoji: '☂️', image: './assets/images/umbrella.jpg', isCorrect: false },
        { id: 'bird', label: '雀仔', emoji: '🐦', image: './assets/images/bird.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '📞',
      promptTitle: '同屋企人傾偈',
      question: '打電話要用乜嘢呀？',
      options: [
        { id: 'phone', label: '電話', emoji: '📱', image: './assets/images/phone.jpg', isCorrect: true },
        { id: 'flower', label: '花朵', emoji: '🌸', image: './assets/images/flower.jpg', isCorrect: false },
        { id: 'chopsticks', label: '筷子', emoji: '🥢', image: './assets/images/chopsticks.jpg', isCorrect: false },
        { id: 'hat', label: '帽', emoji: '🧢', image: './assets/images/hat.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '☀️',
      promptTitle: '太陽好猛',
      question: '出街戴乜嘢遮太陽呀？',
      options: [
        { id: 'hat', label: '帽', emoji: '🧢', image: './assets/images/hat.jpg', isCorrect: true },
        { id: 'tea', label: '茶杯', emoji: '🍵', image: './assets/images/tea.jpg', isCorrect: false },
        { id: 'book', label: '書本', emoji: '📖', image: './assets/images/book.jpg', isCorrect: false },
        { id: 'bed', label: '睡床', emoji: '🛏️', image: './assets/images/bed.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '🍲',
      promptTitle: '飲熱湯',
      question: '飲湯要用乜嘢呀？',
      options: [
        { id: 'spoon', label: '湯匙', emoji: '🥄', image: './assets/images/spoon.jpg', isCorrect: true },
        { id: 'key', label: '鎖匙', emoji: '🔑', image: './assets/images/key.jpg', isCorrect: false },
        { id: 'coat', label: '外套', emoji: '🧥', image: './assets/images/coat.jpg', isCorrect: false },
        { id: 'car', label: '私家車', emoji: '🚗', image: './assets/images/car.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '✉️',
      promptTitle: '剪開信封',
      question: '剪開信封要用乜嘢呀？',
      options: [
        { id: 'scissors', label: '較剪', emoji: '✂️', image: './assets/images/scissors.jpg', isCorrect: true },
        { id: 'apple', label: '蘋果', emoji: '🍎', image: './assets/images/apple.jpg', isCorrect: false },
        { id: 'banana', label: '香蕉', emoji: '🍌', image: './assets/images/banana.jpg', isCorrect: false },
        { id: 'bag', label: '環保袋', emoji: '🛍️', image: './assets/images/bag.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '💦',
      promptTitle: '洗完面',
      question: '要用乜嘢抹乾塊面呀？',
      options: [
        { id: 'towel', label: '毛巾', emoji: '🧣', image: './assets/images/towel.jpg', isCorrect: true },
        { id: 'key', label: '鎖匙', emoji: '🔑', image: './assets/images/key.jpg', isCorrect: false },
        { id: 'watch', label: '手錶', emoji: '⌚', image: './assets/images/watch.jpg', isCorrect: false },
        { id: 'bus', label: '巴士', emoji: '🚌', image: './assets/images/bus.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '💡',
      promptTitle: '屋企停電好黑',
      question: '要用乜嘢照亮呀？',
      options: [
        { id: 'flashlight', label: '電筒', emoji: '🔦', image: './assets/images/flashlight.jpg', isCorrect: true },
        { id: 'bread', label: '麵包', emoji: '🍞', image: './assets/images/bread.jpg', isCorrect: false },
        { id: 'shoes', label: '波鞋', emoji: '👟', image: './assets/images/shoes.jpg', isCorrect: false },
        { id: 'grape', label: '提子', emoji: '🍇', image: './assets/images/grape.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '🚌',
      promptTitle: '搭車買嘢',
      question: '出街要帶邊樣放銀紙同卡呀？',
      options: [
        { id: 'wallet', label: '銀包', emoji: '👛', image: './assets/images/wallet.jpg', isCorrect: true },
        { id: 'toothbrush', label: '牙刷', emoji: '🪥', image: './assets/images/toothbrush.jpg', isCorrect: false },
        { id: 'watermelon', label: '西瓜', emoji: '🍉', image: './assets/images/watermelon.jpg', isCorrect: false },
        { id: 'chair', label: '木椅', emoji: '🪑', image: './assets/images/chair.jpg', isCorrect: false }
      ]
    },
    {
      promptEmoji: '🍲',
      promptTitle: '裝飯食餸',
      question: '要用乜嘢裝白飯呀？',
      options: [
        { id: 'bowl', label: '飯碗', emoji: '🥣', image: './assets/images/bowl.jpg', isCorrect: true },
        { id: 'glasses', label: '眼鏡', emoji: '👓', image: './assets/images/glasses.jpg', isCorrect: false },
        { id: 'umbrella', label: '雨遮', emoji: '☂️', image: './assets/images/umbrella.jpg', isCorrect: false },
        { id: 'pen', label: '原子筆', emoji: '🖊️', image: './assets/images/pen.jpg', isCorrect: false }
      ]
    }
  ];

  var TOTAL_ROUNDS = 5;
  var NEXT_DELAY_MS = 5000;

  var state = {
    questionPool: [],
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

  function drawFreshQuestions(count) {
    var picked = [];
    while (picked.length < count) {
      if (state.questionPool.length === 0) {
        state.questionPool = shuffleArray(QUESTIONS);
      }
      picked.push(state.questionPool.pop());
    }
    return picked;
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
        img.addEventListener('error', function () {
          img.classList.add('is-hidden');
          emojiFallback.classList.remove('is-hidden');
        });
        img.src = opt.image;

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
        global.AudioManager.playMatchChime();
        global.AudioManager.speak('答啱喇，係' + opt.label, 'everyday_correct', false);
        callbacks.onInstruction('答啱喇！係「' + opt.label + '」，好叻呀！', 'everyday_correct', false);

        clearPendingTimer();
        state.nextTimer = global.setTimeout(function () {
          state.nextTimer = null;
          global.AudioManager.playCompleteChime();
          callbacks.onInstruction('做得好！你答晒所有生活配對題目喇！', 'good_job', true);
          callbacks.onComplete('你成功完成晒 ' + TOTAL_ROUNDS + ' 題生活配對喇！');
        }, 4000);
      } else {
        global.AudioManager.playMatchChime();
        global.AudioManager.speak('答啱喇，係' + opt.label, 'everyday_correct', false);
        callbacks.onInstruction('答啱喇！係「' + opt.label + '」，好叻呀！', 'everyday_correct', false);

        clearPendingTimer();
        state.nextTimer = global.setTimeout(function () {
          state.roundIndex += 1;
          state.isLocked = false;
          state.nextTimer = null;
          renderQuestion();
          var nextQ = state.roundList[state.roundIndex];
          callbacks.onInstruction(nextQ.promptTitle + '，' + nextQ.question, 'everyday_intro', true);
        }, NEXT_DELAY_MS);
      }
      return;
    }

    btnEl.classList.add('is-gentle-wrong');
    global.AudioManager.playSoftNeutralChime();
    global.AudioManager.speak(opt.label + '，試下揀另一樣呀', 'try_again', false);
  }

  function startNewGame(shouldSpeakIntro) {
    clearPendingTimer();
    state.roundList = drawFreshQuestions(TOTAL_ROUNDS);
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
