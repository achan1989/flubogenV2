/**
 * The animation playback controls under the animation selector.
 */

import { appState } from '/state/AppState.js';


const Scrubber = {
  props: {},

  setup(props, context) {
    return {};
  },

  template: /*html*/ `
  <div class="flex-col center">
    <input type="range" min="0" step="1">
    <span>
      <button>▶</button>
      <button>⏹</button>
    </span>
  </div>
  `
}


const FrameCtlAndTimecode = {
  props: {},

  setup(props, context) {
    return {};
  },

  template: /*html*/ `
  <div class="flex-col right">
    <span>
      <button>⏮</button>
      <button>ᐊ</button>
      <span>n/m</span>
      <button>ᐅ</button>
      <button>⏭</button>
    </span>
    <span>0:00.00/0:00.00</span>
  </div>
  `
}


export default {
  components: {
    Scrubber,
    FrameCtlAndTimecode,
  },

  setup() {
    return {
      appState,
    };
  },

  template: /*html*/ `
  <div class="flex-row spread">
    <span>{{appState.animations.currentlyEditingTitle}}</span>
    <Scrubber />
    <FrameCtlAndTimecode />
  </div>
  `
}
