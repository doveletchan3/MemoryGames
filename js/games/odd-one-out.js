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
    },
    {
      hint: '有三樣係屋企傢俬電器，邊一樣唔同類？',
      items: [
        { id: 'bed', label: '睡床', emoji: '🛏️', image: './assets/images/bed.jpg', isOdd: false },
        { id: 'chair', label: '木椅', emoji: '🪑', image: './assets/images/chair.jpg', isOdd: false },
        { id: 'clock', label: '時鐘', emoji: '🕰️', image: './assets/images/clock.jpg', isOdd: false },
        { id: 'grape', label: '提子', emoji: '🍇', image: './assets/images/grape.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係花草樹木，邊一樣唔同類？',
      items: [
        { id: 'flower', label: '櫻花', emoji: '🌸', image: './assets/images/flower.jpg', isOdd: false },
        { id: 'sunflower', label: '太陽花', emoji: '🌻', image: './assets/images/sunflower.jpg', isOdd: false },
        { id: 'tree', label: '大樹', emoji: '🌳', image: './assets/images/tree.jpg', isOdd: false },
        { id: 'spoon', label: '湯匙', emoji: '🥄', image: './assets/images/spoon.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係食飯餐具，邊一樣唔同類？',
      items: [
        { id: 'chopsticks', label: '筷子', emoji: '🥢', image: './assets/images/chopsticks.jpg', isOdd: false },
        { id: 'spoon', label: '湯匙', emoji: '🥄', image: './assets/images/spoon.jpg', isOdd: false },
        { id: 'bowl', label: '飯碗', emoji: '🥣', image: './assets/images/bowl.jpg', isOdd: false },
        { id: 'hat', label: '帽', emoji: '🧢', image: './assets/images/hat.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係文具，邊一樣唔同類？',
      items: [
        { id: 'pen', label: '原子筆', emoji: '🖊️', image: './assets/images/pen.jpg', isOdd: false },
        { id: 'book', label: '書本', emoji: '📖', image: './assets/images/book.jpg', isOdd: false },
        { id: 'scissors', label: '較剪', emoji: '✂️', image: './assets/images/scissors.jpg', isOdd: false },
        { id: 'strawberry', label: '士多啤梨', emoji: '🍓', image: './assets/images/strawberry.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係水中動物，邊一樣唔同類？',
      items: [
        { id: 'fish', label: '金魚', emoji: '🐠', image: './assets/images/fish.jpg', isOdd: false },
        { id: 'crab', label: '螃蟹', emoji: '🦀', image: './assets/images/crab.jpg', isOdd: false },
        { id: 'turtle', label: '烏龜', emoji: '🐢', image: './assets/images/turtle.jpg', isOdd: false },
        { id: 'glasses', label: '眼鏡', emoji: '👓', image: './assets/images/glasses.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係蔬菜，邊一樣唔同類？',
      items: [
        { id: 'carrot', label: '紅蘿蔔', emoji: '🥕', image: './assets/images/carrot.jpg', isOdd: false },
        { id: 'corn', label: '粟米', emoji: '🌽', image: './assets/images/corn.jpg', isOdd: false },
        { id: 'broccoli', label: '西蘭花', emoji: '🥦', image: './assets/images/broccoli.jpg', isOdd: false },
        { id: 'shoes', label: '波鞋', emoji: '👟', image: './assets/images/shoes.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係天上見到嘅嘢，邊一樣唔同類？',
      items: [
        { id: 'sun', label: '太陽', emoji: '☀️', image: './assets/images/sun.jpg', isOdd: false },
        { id: 'moon', label: '月亮', emoji: '🌙', image: './assets/images/moon.jpg', isOdd: false },
        { id: 'star', label: '星星', emoji: '⭐', image: './assets/images/star.jpg', isOdd: false },
        { id: 'rice', label: '白飯', emoji: '🍚', image: './assets/images/rice.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係樂器，邊一樣唔同類？',
      items: [
        { id: 'piano', label: '鋼琴', emoji: '🎹', image: './assets/images/piano.jpg', isOdd: false },
        { id: 'guitar', label: '結他', emoji: '🎸', image: './assets/images/guitar.jpg', isOdd: false },
        { id: 'drum', label: '大鼓', emoji: '🥁', image: './assets/images/drum.jpg', isOdd: false },
        { id: 'apple', label: '蘋果', emoji: '🍎', image: './assets/images/apple.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係甜品小食，邊一樣唔同類？',
      items: [
        { id: 'cake', label: '蛋糕', emoji: '🍰', image: './assets/images/cake.jpg', isOdd: false },
        { id: 'cookie', label: '曲奇餅', emoji: '🍪', image: './assets/images/cookie.jpg', isOdd: false },
        { id: 'icecream', label: '雪糕', emoji: '🍦', image: './assets/images/icecream.jpg', isOdd: false },
        { id: 'key', label: '鎖匙', emoji: '🔑', image: './assets/images/key.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係昆蟲，邊一樣唔同類？',
      items: [
        { id: 'butterfly', label: '蝴蝶', emoji: '🦋', image: './assets/images/butterfly.jpg', isOdd: false },
        { id: 'bee', label: '蜜蜂', emoji: '🐝', image: './assets/images/bee.jpg', isOdd: false },
        { id: 'ant', label: '螞蟻', emoji: '🐜', image: './assets/images/ant.jpg', isOdd: false },
        { id: 'tea', label: '熱茶', emoji: '🍵', image: './assets/images/tea.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係波類運動，邊一樣唔同類？',
      items: [
        { id: 'football', label: '足球', emoji: '⚽', image: './assets/images/football.jpg', isOdd: false },
        { id: 'basketball', label: '籃球', emoji: '🏀', image: './assets/images/basketball.jpg', isOdd: false },
        { id: 'tennis', label: '網球', emoji: '🎾', image: './assets/images/tennis.jpg', isOdd: false },
        { id: 'book', label: '書本', emoji: '📖', image: './assets/images/book.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係廚房煮食用具，邊一樣唔同類？',
      items: [
        { id: 'pot', label: '煮食煲', emoji: '🍲', image: './assets/images/pot.jpg', isOdd: false },
        { id: 'pan', label: '煎鍋', emoji: '🍳', image: './assets/images/pan.jpg', isOdd: false },
        { id: 'knife', label: '菜刀', emoji: '🔪', image: './assets/images/knife.jpg', isOdd: false },
        { id: 'bus', label: '巴士', emoji: '🚌', image: './assets/images/bus.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係個人清潔用品，邊一樣唔同類？',
      items: [
        { id: 'toothbrush', label: '牙刷', emoji: '🪥', image: './assets/images/toothbrush.jpg', isOdd: false },
        { id: 'soap', label: '番梘', emoji: '🧼', image: './assets/images/soap.jpg', isOdd: false },
        { id: 'comb', label: '梳子', emoji: '🪮', image: './assets/images/comb.jpg', isOdd: false },
        { id: 'banana', label: '香蕉', emoji: '🍌', image: './assets/images/banana.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係飾物配件，邊一樣唔同類？',
      items: [
        { id: 'watch', label: '手錶', emoji: '⌚', image: './assets/images/watch.jpg', isOdd: false },
        { id: 'glasses', label: '眼鏡', emoji: '👓', image: './assets/images/glasses.jpg', isOdd: false },
        { id: 'hat', label: '帽', emoji: '🧢', image: './assets/images/hat.jpg', isOdd: false },
        { id: 'watermelon', label: '西瓜', emoji: '🍉', image: './assets/images/watermelon.jpg', isOdd: true }
      ]
    },
    {
      hint: '有三樣係大自然風景，邊一樣唔同類？',
      items: [
        { id: 'mountain', label: '高山', emoji: '⛰️', image: './assets/images/mountain.jpg', isOdd: false },
        { id: 'wave', label: '海浪', emoji: '🌊', image: './assets/images/wave.jpg', isOdd: false },
        { id: 'rainbow', label: '彩虹', emoji: '🌈', image: './assets/images/rainbow.jpg', isOdd: false },
        { id: 'phone', label: '電話', emoji: '📱', image: './assets/images/phone.jpg', isOdd: true }
      ]
    }
  ];

  var TOTAL_ROUNDS = 5;
  var NEXT_DELAY_MS = 5000;

  var state = {
    puzzlePool: [],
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

  function drawFreshPuzzles(count) {
    var picked = [];
    while (picked.length < count) {
      if (state.puzzlePool.length === 0) {
        state.puzzlePool = shuffleArray(PUZZLES);
      }
      picked.push(state.puzzlePool.pop());
    }
    return picked;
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
        img.addEventListener('error', function () {
          img.classList.add('is-hidden');
          emojiFallback.classList.remove('is-hidden');
        });
        img.src = item.image;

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
        global.AudioManager.playMatchChime();
        global.AudioManager.speak('答啱喇，' + item.label + '唔同類！', 'odd_correct', false);
        callbacks.onInstruction('答啱喇！「' + item.label + '」的確唔同類，好眼力！', 'odd_correct', false);

        clearPendingTimer();
        state.nextTimer = global.setTimeout(function () {
          state.nextTimer = null;
          global.AudioManager.playCompleteChime();
          callbacks.onInstruction('做得好！你搵晒所有唔同類嘅物件喇！', 'good_job', true);
          callbacks.onComplete('你成功完成晒 ' + TOTAL_ROUNDS + ' 題分類練習喇！');
        }, 4000);
      } else {
        global.AudioManager.playMatchChime();
        global.AudioManager.speak('答啱喇，' + item.label + '唔同類！', 'odd_correct', false);
        callbacks.onInstruction('答啱喇！「' + item.label + '」的確唔同類，好眼力！', 'odd_correct', false);

        clearPendingTimer();
        state.nextTimer = global.setTimeout(function () {
          state.roundIndex += 1;
          state.isLocked = false;
          state.nextTimer = null;
          renderBoard();
          var nextPuzzle = state.roundList[state.roundIndex];
          callbacks.onInstruction(nextPuzzle.hint, 'odd_intro', true);
        }, NEXT_DELAY_MS);
      }
      return;
    }

    btnEl.classList.add('is-gentle-wrong');
    global.AudioManager.playSoftNeutralChime();
    global.AudioManager.speak(item.label + '，試下揀另一張呀', 'try_again', false);
  }

  function startNewGame(shouldSpeakIntro) {
    clearPendingTimer();
    state.roundList = drawFreshPuzzles(TOTAL_ROUNDS);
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
