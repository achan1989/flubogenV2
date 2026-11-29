/**
 * The main animation editing area under the animation selector.
 */

import { appState } from '/state/AppState.js';
import AnimationMatrixEditor from "/components/animation/AnimationMatrixEditor.js";


export default {
  components: {
    AnimationMatrixEditor,
  },

  setup() {
    return {
      appState,
    };
  },

  template: /*html*/ `
  <p>Current animation: {{appState.animations.currentlyEditingTitle}}</p>
  <hr />
  <template v-for="(matrixDef, matrixIndex) in appState.protogenDef.matrices">
    <AnimationMatrixEditor :matrixDef :matrixIndex :animation="appState.animations.currentlyEditing" :frameNum="0" />
    <hr />
  </template>
  `
}
