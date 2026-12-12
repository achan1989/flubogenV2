/**
 * The animation editor for one matrix.
 */

import { useTemplateRef } from 'vue';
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
    maxWidthPixels: {
      type: Number,
      required: true,
    },
  },

  components: {
    AnimationMatrixSvg,
    ColourPanel,
  },

  setup(props, context) {
    const colourPanelComponent = useTemplateRef("colour-panel");

    /**
     * Handle primary interaction with the SVG.
     * @param {Rgb} led
     * @param {Object} modifiers Contains bools for "alt", "ctrl", "meta", "shift".
     */
    function handlePrimary(led, modifiers) {
      const newColor = colourPanelComponent.value.currentColourRgb;
      led.setFrom(newColor);
    }

    /**
     * Handle secondary interaction with the SVG.
     * @param {Rgb} led
     * @param {Object} modifiers Contains bools for "alt", "ctrl", "meta", "shift".
     */
    function handleSecondary(led, modifiers) {
      led.r = 0;
      led.g = 0;
      led.b = 0;
    }

    return {
      colourPanelComponent,
      handlePrimary,
      handleSecondary
    };
  },

  template: /*html*/ `
  <div>
    <div class="flex-col center">
      <span>Matrix {{matrixIndex}}: {{matrixDef.name}}</span>
      <AnimationMatrixSvg
        :matrixDef :matrixIndex :animation :frameNum
        :maxWidthPixels
        @interactPrimary="handlePrimary"
        @interactSecondary="handleSecondary"
      />
    </div>
    <ColourPanel ref="colour-panel" />
  </div>
  `
}
