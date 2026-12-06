/**
 * The main animation editing area under the animation selector.
 */

import { ref, computed, onMounted, onBeforeUnmount, watch, watchEffect } from 'vue';
import { appState } from '/state/AppState.js';
import AnimationMatrixEditor from "/components/animation/AnimationMatrixEditor.js";
import PlaybackControls, { PlaybackState } from "/components/animation/PlaybackControls.js";
import { useShortcuts } from "/state/Shortcuts.js";


export default {
  components: {
    AnimationMatrixEditor,
    PlaybackControls,
  },

  setup() {
    const numFrames = computed(() => { return appState.animations.currentlyEditing.numFrames; });
    const currentFrameIdx = ref(0);
    const displayFrameIdx = computed({
      get() { return currentFrameIdx.value + 1; },
      set(newValue) { currentFrameIdx.value = newValue - 1; },
    });
    const thisCurrentlyEditing = ref(null);

    const playbackState = ref(PlaybackState.STOPPED);
    const animationTimerId = ref(null);
    const framePeriodMs = computed(() => { return 1000 / appState.animations.currentlyEditing.fps; });

    function stopAnimation() {
      if (animationTimerId.value !== null) {
        clearInterval(animationTimerId.value);
        animationTimerId.value = null;
      }
      playbackState.value = PlaybackState.STOPPED;
    }

    function advanceAnimation() {
      const nextFrameIdx = currentFrameIdx.value + 1;
      if (nextFrameIdx >= numFrames.value) {
        stopAnimation();
        currentFrameIdx.value = 0;
      }
      else {
        currentFrameIdx.value = nextFrameIdx;
      }
    }

    function handlePlayButton() {
      if (playbackState.value !== PlaybackState.STOPPED) return;
      console.assert(animationTimerId.value === null);
      animationTimerId.value = setInterval(advanceAnimation, framePeriodMs.value);
      playbackState.value = PlaybackState.PLAYING;
    }

    function handleStopButton() {
      if (playbackState.value !== PlaybackState.PLAYING) return;
      console.assert(animationTimerId.value !== null);
      stopAnimation();
    }

    function handleGoToStart() { currentFrameIdx.value = 0; }
    function handleGoToEnd() { currentFrameIdx.value = numFrames.value - 1; }
    function handleGoBack() {
      const newFrameIdx = currentFrameIdx.value - 1;
      if (newFrameIdx >= 0) { currentFrameIdx.value = newFrameIdx; }
      else /* wrap */ { currentFrameIdx.value = numFrames.value - 1; }
    }
    function handleGoForward() {
      const newFrameIdx = currentFrameIdx.value + 1;
      if (newFrameIdx < numFrames.value) { currentFrameIdx.value = newFrameIdx; }
      else /* wrap */ { currentFrameIdx.value = 0; }
    }

    // When the user changes animations, stop playing and switch to the first frame.
    watchEffect(() => {
      if ((thisCurrentlyEditing.value === null) || (thisCurrentlyEditing.value != appState.animations.currentlyEditing)) {
        stopAnimation();
        thisCurrentlyEditing.value = appState.animations.currentlyEditing;
        currentFrameIdx.value = 0;
      }
    });

    // When the user changes the framerate, update the animation timer interval to match.
    watch(framePeriodMs, () => {
      if (playbackState.value === PlaybackState.PLAYING) {
        handleStopButton();
        handlePlayButton();
      }
    });

    const shortcuts = useShortcuts();

    onMounted(() => {
      shortcuts.addHandler("nextFrame", handleGoForward);
      shortcuts.addHandler("prevFrame", handleGoBack);
    });

    // Stop any in-progress animation (cleaning up the animation timer) when the component is destroyed.
    onBeforeUnmount(() => {
      stopAnimation();
      shortcuts.removeHandler("nextFrame", handleGoForward);
      shortcuts.removeHandler("prevFrame", handleGoBack);
    });

    return {
      appState,
      numFrames,
      currentFrameIdx,
      displayFrameIdx,
      playbackState,
      animationTimerId,
      framePeriodMs,
      handlePlayButton,
      handleStopButton,
      handleGoToStart,
      handleGoToEnd,
      handleGoBack,
      handleGoForward,
    };
  },

  template: /*html*/ `
  <PlaybackControls
    :animation="appState.animations.currentlyEditing"
    v-model:display-frame-idx="displayFrameIdx"
    :playbackState
    :framePeriodMs
    @play="handlePlayButton"
    @stop="handleStopButton"
    @goToStart="handleGoToStart"
    @goBack="handleGoBack"
    @goForward="handleGoForward"
    @goToEnd="handleGoToEnd"
  />
  <hr />
  <template v-for="(matrixDef, matrixIndex) in appState.protogenDef.matrices">
    <AnimationMatrixEditor :matrixDef :matrixIndex :animation="appState.animations.currentlyEditing" :frameNum="currentFrameIdx" />
    <hr />
  </template>
  `
}
