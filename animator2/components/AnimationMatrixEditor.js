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
    const gridCentreOffset = unitsPerGridSquare / 2;
    const ledRadius = 50;

    const svgViewbox = computed(() => {
      const unitsWidth = props.matrixDef.nCols * unitsPerGridSquare;
      const unitsHeight = props.matrixDef.nRows * unitsPerGridSquare;
      return `0 0 ${unitsWidth} ${unitsHeight}`;
    });

    const frameData = computed(() => {
      return props.animation.framesForMatrix(props.matrixIndex).frame(props.frameNum).leds;
    });

    return {
      unitsPerGridSquare,
      gridCentreOffset,
      ledRadius,
      svgViewbox,
      frameData,
    };
  },

  template: /*html*/ `
  <p>
  Matrix {{matrixIndex}} "{{matrixDef.name}}" ({{matrixDef.nRows}} rows, {{matrixDef.nCols}} columns)
  </p>

  <svg xmlns="http://www.w3.org/2000/svg" :viewBox="svgViewbox">
    <g v-for="(rowData, rowIdx) in frameData" stroke="none" fill="gray">
      <circle
        v-for="(led, colIdx) in rowData"
        :cx="(colIdx * unitsPerGridSquare) + gridCentreOffset"
        :cy="(rowIdx * unitsPerGridSquare) + gridCentreOffset"
        :r="ledRadius"
      />
    </g>
  </svg>
  `
}
