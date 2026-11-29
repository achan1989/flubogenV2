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
    const unitsPerGridSquare = 100;
    const unitsPerCheckerbox = unitsPerGridSquare / 2;
    const gridCentreOffset = unitsPerGridSquare / 2;
    const ledRadius = 50;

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

    return {
      unitsPerGridSquare,
      unitsPerCheckerbox,
      gridCentreOffset,
      ledRadius,
      unitsWidth,
      unitsHeight,
      svgViewbox,
      checkerboxViewbox,
      frameData,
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

    <g v-for="(rowData, rowIdx) in frameData" stroke="none" fill="gray">
      <template v-for="(led, colIdx) in rowData">
        <circle v-if="matrixDef.isLedPresent(rowIdx, colIdx)"
          :cx="(colIdx * unitsPerGridSquare) + gridCentreOffset"
          :cy="(rowIdx * unitsPerGridSquare) + gridCentreOffset"
          :r="ledRadius"
        />
      </template>
    </g>
  </svg>
  `
}
