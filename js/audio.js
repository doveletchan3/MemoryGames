(function (global) {
  'use strict';

  var AudioCtx = global.AudioContext || global.webkitAudioContext;
  var audioCtx = null;
  var soundEnabled = true;
  var currentFallbackAudio = null;
  var speechDelayTimer = null;
  var lastInstruction = {
    text: '歡迎嚟到健腦小遊戲，請揀一個遊戲開始玩！',
    key: 'welcome'
  };

  // Local MP3 fallback map when zh-HK Web Speech voice is unavailable
  var AUDIO_FALLBACK_MAP = {
    welcome: './assets/audio/welcome.mp3',
    memory_intro: './assets/audio/memory_intro.mp3',
    memory_match_found: './assets/audio/memory_match_found.mp3',
    good_job: './assets/audio/good_job.mp3',
    apple: './assets/audio/apple.mp3',
    banana: './assets/audio/banana.mp3',
    orange: './assets/audio/orange.mp3',
    watermelon: './assets/audio/watermelon.mp3',
    grape: './assets/audio/grape.mp3',
    strawberry: './assets/audio/strawberry.mp3',
    everyday_intro: './assets/audio/everyday_intro.mp3',
    everyday_correct: './assets/audio/everyday_correct.mp3',
    odd_intro: './assets/audio/odd_intro.mp3',
    odd_correct: './assets/audio/odd_correct.mp3',
    number_intro: './assets/audio/number_intro.mp3',
    try_again: './assets/audio/try_again.mp3'
  };

  function ensureAudioContext() {
    if (!AudioCtx) {
      return null;
    }
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {
        // Ignore resume failure outside gesture
      });
    }
    return audioCtx;
  }

  function unlock() {
    ensureAudioContext();
  }

  function setEnabled(enabled) {
    soundEnabled = Boolean(enabled);
    if (!soundEnabled) {
      stopSpeech();
    }
  }

  function isEnabled() {
    return soundEnabled;
  }

  function stopSpeech() {
    if (speechDelayTimer !== null) {
      global.clearTimeout(speechDelayTimer);
      speechDelayTimer = null;
    }
    if (global.speechSynthesis && typeof global.speechSynthesis.cancel === 'function') {
      try {
        if (global.speechSynthesis.speaking || global.speechSynthesis.pending) {
          global.speechSynthesis.cancel();
        }
      } catch (err) {
        // Ignore
      }
    }
    if (currentFallbackAudio) {
      try {
        currentFallbackAudio.pause();
        currentFallbackAudio.currentTime = 0;
      } catch (err) {
        // Ignore
      }
      currentFallbackAudio = null;
    }
  }

  function findZhHkVoice(voices) {
    if (!voices || !voices.length) {
      return null;
    }
    for (var i = 0; i < voices.length; i++) {
      var lang = (voices[i].lang || '').toLowerCase().replace('_', '-');
      var name = (voices[i].name || '').toLowerCase();
      if (
        lang === 'zh-hk' ||
        lang.indexOf('zh-hk') === 0 ||
        lang.indexOf('yue') === 0 ||
        name.indexOf('sin-ji') !== -1 ||
        name.indexOf('sinji') !== -1 ||
        name.indexOf('cantonese') !== -1 ||
        name.indexOf('hong kong') !== -1
      ) {
        return voices[i];
      }
    }
    return null;
  }

  function playFallbackMp3(key) {
    if (!key || !AUDIO_FALLBACK_MAP[key]) {
      return;
    }
    try {
      var audio = new Audio(AUDIO_FALLBACK_MAP[key]);
      currentFallbackAudio = audio;
      var playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(function () {
          // MP3 file may not be added yet; fail silently
        });
      }
    } catch (err) {
      // Fail silently when offline MP3 is missing
    }
  }

  function setLastInstruction(text, key) {
    lastInstruction = {
      text: text || '',
      key: key || ''
    };
  }

  // Must be called inside a direct user tap handler on iOS Safari
  function speak(text, key, shouldSaveAsInstruction) {
    if (shouldSaveAsInstruction) {
      setLastInstruction(text, key);
    }
    if (!soundEnabled || !text) {
      return;
    }

    unlock();

    if (global.speechSynthesis && global.SpeechSynthesisUtterance) {
      var voices = [];
      try {
        voices = global.speechSynthesis.getVoices() || [];
      } catch (err) {
        voices = [];
      }

      var zhHkVoice = findZhHkVoice(voices);
      // On iPadOS, getVoices() may be empty initially; still try lang='zh-HK' so system voice speaks
      if (zhHkVoice || voices.length === 0) {
        try {
          var wasSpeaking = Boolean(global.speechSynthesis.speaking || global.speechSynthesis.pending);
          stopSpeech();

          // Apple iOS zh-HK TTS reads both 喇 and 嘞 as high-flat laa1; map to 呀 (aa3, tone 3) for natural warm intonation
          var spokenText = text.replace(/喇/g, '呀');
          var utterance = new global.SpeechSynthesisUtterance(spokenText);
          if (zhHkVoice) {
            utterance.voice = zhHkVoice;
          }
          utterance.lang = 'zh-HK';
          utterance.rate = 0.88;
          utterance.pitch = 1.0;
          utterance.onerror = function () {
            playFallbackMp3(key);
          };

          if (wasSpeaking) {
            // Brief delay avoids iOS WebKit bug where cancel() + speak() in same tick drops speech
            speechDelayTimer = global.setTimeout(function () {
              speechDelayTimer = null;
              try {
                global.speechSynthesis.speak(utterance);
              } catch (err) {
                playFallbackMp3(key);
              }
            }, 60);
          } else {
            global.speechSynthesis.speak(utterance);
          }
          return;
        } catch (err) {
          // Fall through to local MP3 map
        }
      }
    }

    stopSpeech();
    playFallbackMp3(key);
  }

  function replayLastInstruction() {
    if (!lastInstruction.text) {
      return;
    }
    speak(lastInstruction.text, lastInstruction.key, false);
  }

  function playTone(freq, startOffset, duration, volume, type) {
    if (!soundEnabled) {
      return;
    }
    var ctx = ensureAudioContext();
    if (!ctx) {
      return;
    }

    try {
      var now = ctx.currentTime + (startOffset || 0);
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();

      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (err) {
      // Ignore Web Audio scheduling errors
    }
  }

  function playTapChime() {
    playTone(523.25, 0, 0.08, 0.1, 'sine');
  }

  function playMatchChime() {
    playTone(523.25, 0, 0.14, 0.14, 'sine');
    playTone(659.25, 0.11, 0.22, 0.15, 'sine');
  }

  function playCompleteChime() {
    playTone(523.25, 0, 0.14, 0.14, 'sine');
    playTone(659.25, 0.12, 0.14, 0.14, 'sine');
    playTone(783.99, 0.24, 0.18, 0.15, 'sine');
    playTone(1046.5, 0.38, 0.32, 0.16, 'sine');
  }

  function playSoftNeutralChime() {
    playTone(349.23, 0, 0.12, 0.08, 'triangle');
  }

  if (global.speechSynthesis && typeof global.speechSynthesis.addEventListener === 'function') {
    global.speechSynthesis.addEventListener('voiceschanged', function () {
      findZhHkVoice(global.speechSynthesis.getVoices() || []);
    });
  }

  global.AudioManager = {
    unlock: unlock,
    setEnabled: setEnabled,
    isEnabled: isEnabled,
    speak: speak,
    stopSpeech: stopSpeech,
    setLastInstruction: setLastInstruction,
    replayLastInstruction: replayLastInstruction,
    playTone: playTone,
    playTapChime: playTapChime,
    playMatchChime: playMatchChime,
    playCompleteChime: playCompleteChime,
    playSoftNeutralChime: playSoftNeutralChime,
    AUDIO_FALLBACK_MAP: AUDIO_FALLBACK_MAP
  };
})(window);
