/**
 * The animation tab's content.
 */

import { ref, useTemplateRef } from 'vue';
import { appState } from '/state/AppState.js';
import AnimationSelector from "/components/animation/AnimationSelector.js";
import AnimationWorkbench from "/components/animation/AnimationWorkbench.js";


export default {
  components: {
    AnimationSelector,
    AnimationWorkbench,
  },

  setup() {
    return {
      appState,
    };
  },

  template: /*html*/ `
  <AnimationSelector />
  <br/>
  <AnimationWorkbench />
  `
}
