/**
 * The main animation editing area under the animation selector.
 */

import { ref, computed, watchEffect } from 'vue';
import { appState } from '/state/AppState.js';
import AnimationMatrixEditor from "/components/animation/AnimationMatrixEditor.js";
import PlaybackControls from "/components/animation/PlaybackControls.js";


export default {
  components: {
    AnimationMatrixEditor,
    PlaybackControls,
  },

  setup() {
    const currentFrameIdx = ref(0);
    const displayFrameIdx = computed({
      get() { return currentFrameIdx.value + 1; },
      set(newValue) { currentFrameIdx.value = newValue - 1; },
    });
    const thisCurrentlyEditing = ref(null);

    // Switch to the first frame when changing animations.
    watchEffect(() => {
      if ((thisCurrentlyEditing.value === null) || (thisCurrentlyEditing.value != appState.animations.currentlyEditing)) {
        thisCurrentlyEditing.value = appState.animations.currentlyEditing;
        currentFrameIdx.value = 0;
      }
    });

    return {
      appState,
      currentFrameIdx,
      displayFrameIdx,
    };
  },

  template: /*html*/ `
  <PlaybackControls
    :animation="appState.animations.currentlyEditing"
    v-model:display-frame-idx="displayFrameIdx"
  />
  <hr />
  <template v-for="(matrixDef, matrixIndex) in appState.protogenDef.matrices">
    <AnimationMatrixEditor :matrixDef :matrixIndex :animation="appState.animations.currentlyEditing" :frameNum="currentFrameIdx" />
    <hr />
  </template>
  `
}
