/**
 * The animation editor for one matrix.
 */

import { ref } from 'vue';
import { appState } from '/state/AppState.js';
import AnimationMatrixSvg from "/components/animation/AnimationMatrixSvg.js";
import ColourPanel from "/components/ColourPanel.js";


export default {
  props: {
    matrixDef: {
      type: Object, /* MatrixDefinition */
      required: true,
    },
    matrixIndex: {
      type: Number,
      required: true,
    },
    animation: {
      type: Object, /* Animation */
      required: true,
    },
    frameNum: {
      type: Number,
      required: true,
    },
  },

  components: {
    AnimationMatrixSvg,
    ColourPanel,
  },

  setup(props, context) {
    /**
     * Handle primary interaction with the SVG.
     * @param {Rgb} led
     * @param {Object} modifiers Contains bools for "alt", "ctrl", "meta", "shift".
     */
    function handlePrimary(led, modifiers) {
      led.r = 200;
    }

    /**
     * Handle secondary interaction with the SVG.
     * @param {Rgb} led
     * @param {Object} modifiers Contains bools for "alt", "ctrl", "meta", "shift".
     */
    function handleSecondary(led, modifiers) {
      led.r = 0;
    }

    return {
      handlePrimary,
      handleSecondary
    };
  },

  template: /*html*/ `
  <p>Matrix {{matrixIndex}} "{{matrixDef.name}}" ({{matrixDef.nRows}} rows, {{matrixDef.nCols}} columns)</p>
  <AnimationMatrixSvg
    :matrixDef :matrixIndex :animation :frameNum
    @interactPrimary="handlePrimary"
    @interactSecondary="handleSecondary"
  />
  <ColourPanel />
  `
}
