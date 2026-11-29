/**
 * The main animation editing area under the animation selector.
 */

import { appState } from '/state/AppState.js';
import AnimationMatrixEditor from "/components/AnimationMatrixEditor.js";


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
  <template v-for="(matrix, index) in appState.protogenDef.matrices">
    <AnimationMatrixEditor :matrix :index />
    <hr />
  </template>
  `
}
