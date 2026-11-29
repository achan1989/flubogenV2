/**
 * The animation editor for one matrix.
 */

import { computed } from 'vue';
import { appState } from '/state/AppState.js';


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

  components: {},

  setup(props, context) {
    // The side length of the grid square.
    const unitsPerGridSquare = 100;
    // The side length of the checkerbox square.
    const unitsPerCheckerbox = unitsPerGridSquare / 2;
    // The visual width of the border around an LED.
    const unitsLedBorder = 10;
    // The stroke width of the border around an LED.
    // This is twice the visual width (plus 1 to ensure there isn't a tiny gap between LEDs),
    // because the stroke is centered on the LED edge and we draw the fill over the stroke.
    // And we do that so we can specify the x & y position of the LED in a sane way.
    const strokeWidthLedBorder = (2 * unitsLedBorder) + 1;
    // The side length of the LED.
    const unitsLedWidth = unitsPerGridSquare - (2 * unitsLedBorder);

    const unitsWidth = computed(() => {
      return props.matrixDef.nCols * unitsPerGridSquare;
    });

    const unitsHeight = computed(() => {
      return props.matrixDef.nRows * unitsPerGridSquare;
    });

    const svgViewbox = computed(() => {
      const unitsWidth = props.matrixDef.nCols * unitsPerGridSquare;
      const unitsHeight = props.matrixDef.nRows * unitsPerGridSquare;
      return `0 0 ${unitsWidth} ${unitsHeight}`;
    });

    const checkerboxViewbox = computed(() => {
      return `0 0 ${unitsPerGridSquare} ${unitsPerGridSquare}`;
    });

    const frameData = computed(() => {
      return props.animation.framesForMatrix(props.matrixIndex).frame(props.frameNum).leds;
    });

    /**
     * Get the x coord for an LED rectangle.
     * @param {Number} colIdx
     */
    function ledX(colIdx) {
      return (colIdx * unitsPerGridSquare) + unitsLedBorder;
    }

    /**
     * Get the y coord for an LED rectangle.
     * @param {Number} rowIdx
     */
    function ledY(rowIdx) {
      return (rowIdx * unitsPerGridSquare) + unitsLedBorder;
    }

    return {
      unitsPerGridSquare,
      unitsPerCheckerbox,
      unitsLedWidth,
      unitsWidth,
      unitsHeight,
      svgViewbox,
      checkerboxViewbox,
      frameData,
      ledX,
      ledY,
      strokeWidthLedBorder,
    };
  },

  template: /*html*/ `
  <p>
  Matrix {{matrixIndex}} "{{matrixDef.name}}" ({{matrixDef.nRows}} rows, {{matrixDef.nCols}} columns)
  </p>

  <svg xmlns="http://www.w3.org/2000/svg" :viewBox="svgViewbox">
    <defs>
      <pattern id="checkerbox" :viewBox="checkerboxViewbox" :width="unitsPerGridSquare" :height="unitsPerGridSquare" patternUnits="userSpaceOnUse">
        <!-- solid background -->
        <rect x="0" y="0" :width="unitsPerGridSquare" :height="unitsPerGridSquare" fill="#000000"/>
        <!-- Then 2 grey squares -->
        <rect x="0" y="0" :width="unitsPerCheckerbox" :height="unitsPerCheckerbox" fill="#151515"/>
        <rect :x="unitsPerCheckerbox" :y="unitsPerCheckerbox" :width="unitsPerCheckerbox" :height="unitsPerCheckerbox" fill="#151515"/>
      </pattern>
    </defs>

    <!-- The checkerboard background underneath all the LEDs -->
    <rect :width="unitsWidth" :height="unitsHeight" fill="url(#checkerbox)"/>

    <g v-for="(rowData, rowIdx) in frameData"
       stroke="#666666" :stroke-width="strokeWidthLedBorder" paint-order="stroke">
      <template v-for="(led, colIdx) in rowData">
        <rect v-if="matrixDef.isLedPresent(rowIdx, colIdx)"
          :x="ledX(colIdx)"
          :y="ledY(rowIdx)"
          :width="unitsLedWidth"
          :height="unitsLedWidth"
          :fill="led.asCssRgb()"
        />
      </template>
    </g>
  </svg>
  `
}
