/**
 * The animation editor for one matrix.
 */

import { useTemplateRef, computed } from 'vue';
import AnimationMatrixSvg from "/components/animation/AnimationMatrixSvg.js";
import ColourPanel from "/components/ColourPanel.js";
import { MatrixUse } from "/state/Animation.js";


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

    const isReadOnly = computed(() => {
      const settings = props.animation.settingsForMatrix(props.matrixIndex);
      switch (settings.matrixUse) {
        case MatrixUse.ANIMATED:
          return false;
        case MatrixUse.CONSTANT_COLOUR:
          return true;
        case MatrixUse.OFF:
          throw new Error("Should not be showing an editor");
        default:
          throw new Error(`Unexpected MatrixUse: '${settings.matrixUse}'`);
      }
    });

    /**
     * Handle primary interaction with the SVG.
     * @param {Rgb} led
     * @param {Object} modifiers Contains bools for "alt", "ctrl", "meta", "shift".
     */
    function handlePrimary(led, modifiers) {
      if (isReadOnly.value) { return; }
      const newColor = colourPanelComponent.value.currentColourRgb;
      led.setFrom(newColor);
    }

    /**
     * Handle secondary interaction with the SVG.
     * @param {Rgb} led
     * @param {Object} modifiers Contains bools for "alt", "ctrl", "meta", "shift".
     */
    function handleSecondary(led, modifiers) {
      if (isReadOnly.value) { return; }
      led.r = 0;
      led.g = 0;
      led.b = 0;
    }

    return {
      colourPanelComponent,
      isReadOnly,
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
    <ColourPanel v-if="!isReadOnly" ref="colour-panel"  />
  </div>
  `
}
