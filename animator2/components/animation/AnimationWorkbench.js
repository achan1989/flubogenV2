/**
 * The main animation editing area under the animation selector.
 */

import { appState } from '/state/AppState.js';
import AnimationMatrixEditor from "/components/animation/AnimationMatrixEditor.js";
import PlaybackControls from "/components/animation/PlaybackControls.js";


export default {
  components: {
    AnimationMatrixEditor,
    PlaybackControls,
  },

  setup() {
    return {
      appState,
    };
  },

  template: /*html*/ `
  <PlaybackControls />
  <hr />
  <template v-for="(matrixDef, matrixIndex) in appState.protogenDef.matrices">
    <AnimationMatrixEditor :matrixDef :matrixIndex :animation="appState.animations.currentlyEditing" :frameNum="0" />
    <hr />
  </template>
  `
}
