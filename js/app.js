(function (global) {
  'use strict';

  var appState = null;
  var resetStep = 0;
  var activeGameId = null;

  var dom = {};

  function cacheDom() {
    dom.btnHome = document.getElementById('btn-home');
    dom.homeBrand = document.getElementById('home-brand');
    dom.btnReplayVoice = document.getElementById('btn-replay-voice');
    dom.btnToggleSound = document.getElementById('btn-toggle-sound');
    dom.soundIcon = document.getElementById('sound-icon');
    dom.soundLabel = document.getElementById('sound-label');
    dom.instructionText = document.getElementById('instruction-text');

    dom.viewHome = document.getElementById('view-home');
    dom.viewMemoryMatch = document.getElementById('view-memory-match');
    dom.viewEverydayMatch = document.getElementById('view-everyday-match');
    dom.viewOddOneOut = document.getElementById('view-odd-one-out');
    dom.viewNumberOrder = document.getElementById('view-number-order');

    dom.btnStartMemory = document.getElementById('btn-start-memory');
    dom.btnStartEveryday = document.getElementById('btn-start-everyday');
    dom.btnStartOdd = document.getElementById('btn-start-odd');
    dom.btnStartNumber = document.getElementById('btn-start-number');

    dom.statMemoryMatch = document.getElementById('stat-memory-match');
    dom.statEverydayMatch = document.getElementById('stat-everyday-match');
    dom.statOddOneOut = document.getElementById('stat-odd-one-out');
    dom.statNumberOrder = document.getElementById('stat-number-order');
    dom.totalCompletedText = document.getElementById('total-completed-text');

    dom.gameCompleteModal = document.getElementById('game-complete-modal');
    dom.gameCompleteDesc = document.getElementById('game-complete-desc');
    dom.btnGamePlayAgain = document.getElementById('btn-game-play-again');
    dom.btnGameGoHome = document.getElementById('btn-game-go-home');

    dom.btnResetProgress = document.getElementById('btn-reset-progress');
    dom.resetModal = document.getElementById('reset-modal');
    dom.resetModalTitle = document.getElementById('reset-modal-title');
    dom.resetModalBody = document.getElementById('reset-modal-body');
    dom.btnResetCancel = document.getElementById('btn-reset-cancel');
    dom.btnResetConfirm = document.getElementById('btn-reset-confirm');
  }

  function setInstruction(text, key, shouldSpeak) {
    dom.instructionText.textContent = text;
    global.AudioManager.setLastInstruction(text, key);
    if (shouldSpeak) {
      global.AudioManager.speak(text, key, true);
    }
  }

  function updateSoundButtonUI() {
    var enabled = appState.soundEnabled;
    dom.btnToggleSound.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    dom.soundIcon.textContent = enabled ? '🔔' : '🔇';
    dom.soundLabel.textContent = enabled ? '聲音：開' : '聲音：關';
    global.AudioManager.setEnabled(enabled);
  }

  function updateStatsUI() {
    dom.statMemoryMatch.textContent = '已完成：' + appState.memoryMatchCompleted + ' 次';
    dom.statEverydayMatch.textContent = '已完成：' + appState.colourSequenceCompleted + ' 次';
    dom.statOddOneOut.textContent = '已完成：' + appState.game3Completed + ' 次';
    dom.statNumberOrder.textContent = '已完成：' + appState.game4Completed + ' 次';
    var total = global.AppStorage.getTotalCompleted(appState);
    dom.totalCompletedText.textContent = '總共完成：' + total + ' 次遊戲';
  }

  function stopAllGames() {
    global.MemoryMatchGame.stop();
    global.EverydayMatchGame.stop();
    global.OddOneOutGame.stop();
    global.NumberOrderGame.stop();
  }

  function hideAllViews() {
    dom.viewHome.classList.add('is-hidden');
    dom.viewMemoryMatch.classList.add('is-hidden');
    dom.viewEverydayMatch.classList.add('is-hidden');
    dom.viewOddOneOut.classList.add('is-hidden');
    dom.viewNumberOrder.classList.add('is-hidden');
    dom.gameCompleteModal.classList.add('is-hidden');
  }

  function showHomeView(shouldSpeak) {
    stopAllGames();
    activeGameId = null;
    hideAllViews();
    dom.viewHome.classList.remove('is-hidden');
    dom.btnHome.classList.add('is-hidden');
    dom.homeBrand.classList.remove('is-hidden');

    updateStatsUI();
    setInstruction('歡迎嚟到健腦小遊戲，請揀一個遊戲開始玩！', 'welcome', shouldSpeak);
  }

  function openGameView(gameId) {
    stopAllGames();
    hideAllViews();
    activeGameId = gameId;
    dom.homeBrand.classList.add('is-hidden');
    dom.btnHome.classList.remove('is-hidden');

    if (gameId === 'memory') {
      dom.viewMemoryMatch.classList.remove('is-hidden');
      global.MemoryMatchGame.start(appState.memoryMatchDifficulty, true);
    } else if (gameId === 'everyday') {
      dom.viewEverydayMatch.classList.remove('is-hidden');
      global.EverydayMatchGame.start(true);
    } else if (gameId === 'odd') {
      dom.viewOddOneOut.classList.remove('is-hidden');
      global.OddOneOutGame.start(true);
    } else if (gameId === 'number') {
      dom.viewNumberOrder.classList.remove('is-hidden');
      global.NumberOrderGame.start(true);
    }
  }

  function showSharedCompleteModal(descText) {
    dom.gameCompleteDesc.textContent = descText;
    dom.gameCompleteModal.classList.remove('is-hidden');
  }

  function openResetStep1() {
    resetStep = 1;
    dom.resetModalTitle.textContent = '確定要重設所有進度嗎？';
    dom.resetModalBody.textContent = '呢個動作會清除你完成過嘅遊戲次數紀錄。';
    dom.btnResetConfirm.textContent = '繼續重設';
    dom.resetModal.classList.remove('is-hidden');
  }

  function advanceResetStep2() {
    resetStep = 2;
    dom.resetModalTitle.textContent = '再確認一次：確定清空？';
    dom.resetModalBody.textContent = '重設後所有紀錄會變返零，無法復原。';
    dom.btnResetConfirm.textContent = '確定清空';
  }

  function closeResetModal() {
    resetStep = 0;
    dom.resetModal.classList.add('is-hidden');
  }

  function bindEvents() {
    dom.btnHome.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      showHomeView(false);
    });

    dom.btnReplayVoice.addEventListener('click', function () {
      global.AudioManager.unlock();
      if (!appState.soundEnabled) {
        appState.soundEnabled = true;
        global.AppStorage.save(appState);
        updateSoundButtonUI();
      }
      global.AudioManager.replayLastInstruction();
    });

    dom.btnToggleSound.addEventListener('click', function () {
      global.AudioManager.unlock();
      appState.soundEnabled = !appState.soundEnabled;
      global.AppStorage.save(appState);
      updateSoundButtonUI();
      if (appState.soundEnabled) {
        global.AudioManager.playTapChime();
      }
    });

    dom.btnStartMemory.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      openGameView('memory');
    });

    dom.btnStartEveryday.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      openGameView('everyday');
    });

    dom.btnStartOdd.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      openGameView('odd');
    });

    dom.btnStartNumber.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      openGameView('number');
    });

    dom.btnGamePlayAgain.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      if (activeGameId) {
        openGameView(activeGameId);
      }
    });

    dom.btnGameGoHome.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      showHomeView(false);
    });

    dom.btnResetProgress.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      openResetStep1();
    });

    dom.btnResetCancel.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      closeResetModal();
    });

    dom.btnResetConfirm.addEventListener('click', function () {
      global.AudioManager.unlock();
      global.AudioManager.playTapChime();
      if (resetStep === 1) {
        advanceResetStep2();
      } else if (resetStep === 2) {
        appState = global.AppStorage.resetAll();
        updateStatsUI();
        closeResetModal();
        setInstruction('已經重設進度，可以重新開始玩喇！', 'welcome', true);
      }
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      global.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () {
          // Service worker registration failed (e.g. non-HTTPS local file)
        });
      });
    }
  }

  function bootstrap() {
    cacheDom();
    appState = global.AppStorage.load();
    updateSoundButtonUI();
    updateStatsUI();

    global.MemoryMatchGame.init({
      initialDifficulty: appState.memoryMatchDifficulty,
      onInstruction: function (text, key, shouldSpeak) {
        setInstruction(text, key, shouldSpeak);
      },
      onDifficultyChange: function (diff) {
        appState.memoryMatchDifficulty = diff;
        global.AppStorage.save(appState);
      },
      onComplete: function () {
        appState.memoryMatchCompleted += 1;
        global.AppStorage.save(appState);
        updateStatsUI();
      },
      onGoHome: function () {
        showHomeView(false);
      }
    });

    global.EverydayMatchGame.init({
      onInstruction: function (text, key, shouldSpeak) {
        setInstruction(text, key, shouldSpeak);
      },
      onComplete: function (descText) {
        appState.colourSequenceCompleted += 1;
        global.AppStorage.save(appState);
        updateStatsUI();
        showSharedCompleteModal(descText);
      }
    });

    global.OddOneOutGame.init({
      onInstruction: function (text, key, shouldSpeak) {
        setInstruction(text, key, shouldSpeak);
      },
      onComplete: function (descText) {
        appState.game3Completed += 1;
        global.AppStorage.save(appState);
        updateStatsUI();
        showSharedCompleteModal(descText);
      }
    });

    global.NumberOrderGame.init({
      onInstruction: function (text, key, shouldSpeak) {
        setInstruction(text, key, shouldSpeak);
      },
      onComplete: function (descText) {
        appState.game4Completed += 1;
        global.AppStorage.save(appState);
        updateStatsUI();
        showSharedCompleteModal(descText);
      }
    });

    bindEvents();
    registerServiceWorker();
    showHomeView(false);
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})(window);
