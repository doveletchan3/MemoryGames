(function (global) {
  'use strict';

  var STORAGE_KEY = 'elderly_memory_app_progress_v1';

  function createDefaultState() {
    return {
      soundEnabled: true,
      memoryMatchCompleted: 0,
      colourSequenceCompleted: 0,
      game3Completed: 0,
      game4Completed: 0,
      memoryMatchDifficulty: 'easy'
    };
  }

  function safeParse(raw) {
    if (!raw) {
      return createDefaultState();
    }
    try {
      var parsed = JSON.parse(raw);
      var defaults = createDefaultState();
      return {
        soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : defaults.soundEnabled,
        memoryMatchCompleted: typeof parsed.memoryMatchCompleted === 'number' ? parsed.memoryMatchCompleted : 0,
        colourSequenceCompleted: typeof parsed.colourSequenceCompleted === 'number' ? parsed.colourSequenceCompleted : 0,
        game3Completed: typeof parsed.game3Completed === 'number' ? parsed.game3Completed : 0,
        game4Completed: typeof parsed.game4Completed === 'number' ? parsed.game4Completed : 0,
        memoryMatchDifficulty: typeof parsed.memoryMatchDifficulty === 'string' ? parsed.memoryMatchDifficulty : 'easy'
      };
    } catch (err) {
      return createDefaultState();
    }
  }

  function load() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      return safeParse(raw);
    } catch (err) {
      return createDefaultState();
    }
  }

  function save(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore storage errors in restricted/private Safari modes
    }
  }

  function resetAll() {
    var current = load();
    var fresh = createDefaultState();
    fresh.soundEnabled = current.soundEnabled;
    save(fresh);
    return fresh;
  }

  function getTotalCompleted(state) {
    return (
      (state.memoryMatchCompleted || 0) +
      (state.colourSequenceCompleted || 0) +
      (state.game3Completed || 0) +
      (state.game4Completed || 0)
    );
  }

  global.AppStorage = {
    load: load,
    save: save,
    resetAll: resetAll,
    getTotalCompleted: getTotalCompleted
  };
})(window);
