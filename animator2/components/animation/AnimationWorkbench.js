/**
 * The main animation editing area under the animation selector.
 */

import { ref, computed, onMounted, onBeforeUnmount, watch, watchEffect, useTemplateRef } from 'vue';
import { appState } from '/state/AppState.js';
import AnimationMatrixEditor from "/components/animation/AnimationMatrixEditor.js";
import PlaybackControls, { PlaybackState } from "/components/animation/PlaybackControls.js";
import { useShortcuts } from "/state/Shortcuts.js";
import { MatrixUse } from "/state/Animation.js";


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

    const copiedFrame = ref(null);

    const workbenchContainerNode = useTemplateRef("workbench-container");
    // Starts very large = no initial constraint. Will be updated via onContainerResized() once
    // the component is mounted.
    const matrixEditorMaxWidth = ref(100000);
    const resizeObserver = ref(null);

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

    function addFrameHere() {
      appState.animations.currentlyEditing.addFrameAt(currentFrameIdx.value);
    }

    function addFrameAfter() {
      appState.animations.currentlyEditing.addFrameAfter(currentFrameIdx.value);
      currentFrameIdx.value += 1;
    }

    function copyFrame() {
      copiedFrame.value = appState.animations.currentlyEditing.cloneFrameForCopyPaste(currentFrameIdx.value);
    }

    function pasteFrame() {
      console.assert(copiedFrame.value !== null);
      appState.animations.currentlyEditing.pasteFrameInto(currentFrameIdx.value, copiedFrame.value);
    }

    function clearFrame() {
      appState.animations.currentlyEditing.clearFrameAt(currentFrameIdx.value);
    }

    function removeFrame() {
      const numFramesBeforeRemove = appState.animations.currentlyEditing.numFrames;
      if (numFramesBeforeRemove === 1) { throw new Error("Can't remove last frame"); }
      const removeIdx = currentFrameIdx.value;
      if (currentFrameIdx.value === (numFramesBeforeRemove - 1)) { currentFrameIdx.value -= 1; }
      appState.animations.currentlyEditing.removeFrameAt(removeIdx);
    }

    function onContainerResized(entries) {
      console.assert(entries[0].contentBoxSize.length === 1);
      const containerWidth = entries[0].contentBoxSize[0].inlineSize;
      matrixEditorMaxWidth.value = containerWidth;
    }

    function matrixNeedsEditor(matrixIndex) {
      const settings = appState.animations.currentlyEditing.settingsForMatrix(matrixIndex);
      switch (settings.matrixUse) {
        case MatrixUse.ANIMATED:
        case MatrixUse.CONSTANT_COLOUR:
          return true;
        case MatrixUse.OFF:
          return false;
        default:
          throw new Error(`Unexpected MatrixUse: '${settings.matrixUse}'`);
      }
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

      resizeObserver.value = new ResizeObserver(onContainerResized);
      resizeObserver.value.observe(workbenchContainerNode.value);
    });

    // Stop any in-progress animation (cleaning up the animation timer) when the component is destroyed.
    onBeforeUnmount(() => {
      stopAnimation();
      shortcuts.removeHandler("nextFrame", handleGoForward);
      shortcuts.removeHandler("prevFrame", handleGoBack);

      resizeObserver.value.disconnect();
    });

    return {
      appState,
      numFrames,
      currentFrameIdx,
      displayFrameIdx,
      playbackState,
      animationTimerId,
      framePeriodMs,
      copiedFrame,
      workbenchContainerNode,
      matrixEditorMaxWidth,
      resizeObserver,
      handlePlayButton,
      handleStopButton,
      handleGoToStart,
      handleGoToEnd,
      handleGoBack,
      handleGoForward,
      addFrameHere,
      addFrameAfter,
      copyFrame,
      pasteFrame,
      clearFrame,
      removeFrame,
      matrixNeedsEditor,
    };
  },

  template: /*html*/ `
  <div ref="workbench-container">
    <PlaybackControls
      :animation="appState.animations.currentlyEditing"
      v-model:display-frame-idx="displayFrameIdx"
      :playbackState
      :framePeriodMs
      :canPaste="copiedFrame !== null"
      @play="handlePlayButton"
      @stop="handleStopButton"
      @goToStart="handleGoToStart"
      @goBack="handleGoBack"
      @goForward="handleGoForward"
      @goToEnd="handleGoToEnd"
      @addFrameHere="addFrameHere"
      @addFrameAfter="addFrameAfter"
      @copyFrame="copyFrame"
      @pasteFrame="pasteFrame"
      @clearFrame="clearFrame"
      @removeFrame="removeFrame"
    />

    <template v-for="(matrixDef, matrixIndex) in appState.protogenDef.matrices">
      <template v-if="matrixNeedsEditor(matrixIndex)">
        <AnimationMatrixEditor
          :matrixDef :matrixIndex
          :animation="appState.animations.currentlyEditing" :frameNum="currentFrameIdx"
          :maxWidthPixels="matrixEditorMaxWidth"
        />
        <hr />
      </template>
    </template>
  </div>
  `
}
