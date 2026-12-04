/**
 * The animation playback controls under the animation selector.
 */

import { computed } from 'vue';
import { appState } from '/state/AppState.js';


const Scrubber = {
  props: {
    numFrames: {
      type: Number,
      required: true,
    },
    displayFrameIdx: {
      type: Number,
      required: true,
    },
  },

  emits: {
    "update:displayFrameIdx": (value) => { return Number.isSafeInteger(value) && value > 0; },
  },

  setup(props, context) {
    return {};
  },

  template: /*html*/ `
  <div class="flex-col center">
    <input type="range" min="1" step="1" :max="numFrames"
      :value="displayFrameIdx"
      @input="$emit('update:displayFrameIdx', parseInt($event.target.value))" >
    <span>
      <button>▶</button>
      <button>⏹</button>
    </span>
  </div>
  `
}


const FrameCtlAndTimecode = {
  props: {
    numFrames: {
      type: Number,
      required: true,
    },
    displayFrameIdx: {
      type: Number,
      required: true,
    },
  },

  setup(props, context) {
    return {};
  },

  template: /*html*/ `
  <div class="flex-col right">
    <span>
      <button>⏮</button>
      <button>ᐊ</button>
      <span>{{displayFrameIdx}}/{{numFrames}}</span>
      <button>ᐅ</button>
      <button>⏭</button>
    </span>
    <span>0:00.00/0:00.00</span>
  </div>
  `
}


export default {
  props: {
    animation: {
      type: Object, /* Animation */
      required: true,
    },
    displayFrameIdx: {
      type: Number,
      required: true,
    },
  },

  emits: {
    "update:displayFrameIdx": (value) => { return Number.isSafeInteger(value) && value > 0; },
  },

  components: {
    Scrubber,
    FrameCtlAndTimecode,
  },

  setup(props, context) {
    const numFrames = computed(() => { return props.animation.numFrames; })

    return {
      appState,
      numFrames,
    };
  },

  template: /*html*/ `
  <div class="flex-row spread">
    <span>{{appState.animations.currentlyEditingTitle}}</span>
    <Scrubber :numFrames :displayFrameIdx @update:display-frame-idx="$emit('update:displayFrameIdx', $event)" />
    <FrameCtlAndTimecode :numFrames :displayFrameIdx />
  </div>
  `
}
