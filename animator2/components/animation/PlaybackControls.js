/**
 * The animation playback controls under the animation selector.
 */

import { computed } from 'vue';
import { appState } from '/state/AppState.js';
import { Enum } from "/scripts/Enum.js";


export const PlaybackState = Enum("STOPPED", "PLAYING");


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
    playbackState: {
      type: Number, /* PlaybackState enum */
      required: true,
    },
  },

  emits: {
    "update:displayFrameIdx": (value) => { return Number.isSafeInteger(value) && value > 0; },
    "play": null,
    "stop": null,
  },

  setup(props, context) {
    const emit = context.emit;

    const playOrStopText = computed(() => {
      switch (props.playbackState) {
        case PlaybackState.STOPPED:
          return "▶";
        case PlaybackState.PLAYING:
          return "⏹";
        default:
          throw new Error(`Unknown PlaybackState: ${props.playbackState} (${typeof props.playbackState})`);
      }
    });

    function emitPlayOrStop(_evt) {
      switch (props.playbackState) {
        case PlaybackState.STOPPED:
          emit("play");
          break;
        case PlaybackState.PLAYING:
          emit("stop");
          break;
        default:
          throw new Error(`Unknown PlaybackState: ${props.playbackState} (${typeof props.playbackState})`);
      }
    }

    return {
      playOrStopText,
      emitPlayOrStop,
    };
  },

  template: /*html*/ `
  <div class="flex-col center">
    <input type="range" min="1" step="1" :max="numFrames"
      :value="displayFrameIdx"
      @input="$emit('update:displayFrameIdx', parseInt($event.target.value))" >
    <span>
      <button @click="emitPlayOrStop" >{{playOrStopText}}</button>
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
    framePeriodMs: {
      type: Number,
      required: true,
    },
  },

  emits: ["goToStart", "goBack", "goForward", "goToEnd"],

  setup(props, context) {
    const numberFormat = new Intl.NumberFormat(
      undefined, {minimumIntegerDigits: 2, minimumFractionDigits: 2, maximumFractionDigits: 2}
    );

    function formatTimeCode(timeMs) {
      const timeAsSecs = timeMs / 1000;
      const timeAsMins = timeAsSecs / 60;

      const wholeMinutes = Math.floor(timeAsMins);
      // Fractional
      const remainderSecs = timeAsSecs - (wholeMinutes * 60);
      //const remainderMs = timeMs - (wholeMinutes *  60 * 1000) - (remainderSecs * 1000);
      return `${wholeMinutes}:${numberFormat.format(remainderSecs)}`;
    }

    function timecodeText() {
      const frameIdx = props.displayFrameIdx - 1;
      const msUntilNow = frameIdx * props.framePeriodMs;
      const msTotalDuration = props.numFrames * props.framePeriodMs;
      return `${formatTimeCode(msUntilNow)}/${formatTimeCode(msTotalDuration)}`;
    }
  
    return {
      timecodeText,
    };
  },

  template: /*html*/ `
  <div class="flex-col right">
    <span>
      <button @click="$emit('goToStart')">⏮</button>
      <button @click="$emit('goBack')">ᐊ</button>
      <span>{{displayFrameIdx}}/{{numFrames}}</span>
      <button @click="$emit('goForward')">ᐅ</button>
      <button @click="$emit('goToEnd')">⏭</button>
    </span>
    <span>{{timecodeText()}}</span>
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
    playbackState: {
      type: Number, /* PlaybackState enum */
      required: true,
    },
    framePeriodMs: {
      type: Number,
      required: true,
    },
  },

  emits: {
    "update:displayFrameIdx": (value) => { return Number.isSafeInteger(value) && value > 0; },
    "play": null,
    "stop": null,
    "goToStart": null,
    "goBack": null,
    "goForward": null,
    "goToEnd": null,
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
    <Scrubber
      :numFrames
      :displayFrameIdx @update:display-frame-idx="$emit('update:displayFrameIdx', $event)"
      :playbackState
      @play="$emit('play')"
      @stop="$emit('stop')"
    />
    <FrameCtlAndTimecode
      :numFrames :displayFrameIdx :framePeriodMs
      @goToStart="$emit('goToStart')"
      @goBack="$emit('goBack')"
      @goForward="$emit('goForward')"
      @goToEnd="$emit('goToEnd')"
    />
  </div>
  `
}
