/**
 * The interactive SVG for the animation editor.
 */

import { computed, useTemplateRef, readonly } from 'vue';
import { appState } from '/state/AppState.js';
import { MatrixUse, Frame, Rgb } from "/state/Animation.js";


/**
 * Limits the rendered size of the matrix.
 * We don't want a 4x4 pixel matrix to be displayed super huge across the whole width of the screen.
 */
const MAX_PIXEL_WIDTH_OF_GRID_SQUARE = 40;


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

  emits: ["interactPrimary", "interactSecondary"],

  components: {},

  setup(props, context) {
    const emit = context.emit;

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

    const svgNode = useTemplateRef("svg");

    const svgViewbox = computed(() => {
      const unitsWidth = props.matrixDef.nCols * unitsPerGridSquare;
      const unitsHeight = props.matrixDef.nRows * unitsPerGridSquare;
      return `0 0 ${unitsWidth} ${unitsHeight}`;
    });

    const checkerboxViewbox = computed(() => {
      return `0 0 ${unitsPerGridSquare} ${unitsPerGridSquare}`;
    });

    /**
     * Limits the rendered size of the matrix.
     * We don't want a 4x4 pixel matrix to be displayed super huge across the whole width of the screen.
     */
    const svgNodeWidth = computed(() => {
      const nCols = props.matrixDef.nCols;
      // If drawing into all of the available width:
      const nativePixelWidthOfGridSquare = props.maxWidthPixels / nCols;
      if (nativePixelWidthOfGridSquare <= MAX_PIXEL_WIDTH_OF_GRID_SQUARE) {
        return "100%";
      }
      else {
        const constrainedWidthPixels = MAX_PIXEL_WIDTH_OF_GRID_SQUARE * nCols;
        return `${constrainedWidthPixels}`;
      }
    });

    const frameData = computed(() => {
      const settings = props.animation.settingsForMatrix(props.matrixIndex);
      switch (settings.matrixUse) {
        case MatrixUse.ANIMATED:
          return props.animation.framesForMatrix(props.matrixIndex).frame(props.frameNum).leds;

        case MatrixUse.CONSTANT_COLOUR: {
          const colour = Rgb.fromHexString(settings.constantColour);
          const frame = new Frame(props.matrixDef);
          frame.fill(colour);
          return readonly(frame.leds);
        }

        case MatrixUse.OFF:
          throw new Error("Should not be showing an editor");
        default:
          throw new Error(`Unexpected MatrixUse: '${settings.matrixUse}'`);
      }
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

    /**
     * Get the LED at the given SVG unit coordinates. There may be none.
     * @param {Number} x
     * @param {Number} y
     * @returns {Rgb | null}
     */
    function ledAtSvgCoords(x, y) {
      // First transform the coords into row and column indices.
      const rowIdx = Math.floor(y / unitsPerGridSquare);
      const colIdx = Math.floor(x / unitsPerGridSquare);
      // Only fetch the LED if it exists.
      if (!props.matrixDef.isLedPresent(rowIdx, colIdx)) return null;
      return frameData.value[rowIdx][colIdx];
    }

    /**
     * Convert the position from a MouseEvent to the SVG's unit coordinates.
     * @param {MouseEvent} evt
     * @return {DOMPoint}
     */
    function mouseToSvgCoords(evt) {
      const point = new DOMPoint(evt.clientX, evt.clientY);
      return point.matrixTransform(svgNode.value.getScreenCTM().inverse());
    }

    /**
     * Handle the mouse clicks and click-drags on the matrix.
     * If this is a valid click on an LED, emit an event.
     * @param {MouseEvent} evt
     */
    function handleMouseEvent(evt) {
      const PRIMARY_BTN = 1;
      const SECONDARY_BTN = 2;

      const isPrimary = (evt.buttons & PRIMARY_BTN) !== 0;
      const isSecondary = (evt.buttons & SECONDARY_BTN) !== 0;
      const isInvalid = isPrimary && isSecondary;
      if (isInvalid || !(isPrimary || isSecondary)) return;

      const {x, y} = mouseToSvgCoords(evt);
      const led = ledAtSvgCoords(x, y);
      if (led === null) return;

      const modifiers = {
        alt: evt.altKey,
        ctrl: evt.ctrlKey,
        meta: evt.metaKey,
        shift: evt.shiftKey,
      };

      if (isPrimary) {
        emit("interactPrimary", led, modifiers);
      } else {
        emit("interactSecondary", led, modifiers);
      }
    }

    return {
      unitsPerGridSquare,
      unitsPerCheckerbox,
      unitsLedWidth,
      unitsWidth,
      unitsHeight,
      svgNode,
      svgViewbox,
      checkerboxViewbox,
      svgNodeWidth,
      frameData,
      ledX,
      ledY,
      strokeWidthLedBorder,
      handleMouseEvent,
    };
  },

  template: /*html*/ `
  <svg xmlns="http://www.w3.org/2000/svg"
       ref="svg"
       class="matrix"
       :viewBox="svgViewbox"
       :width="svgNodeWidth"
       @contextmenu.prevent
       @mousedown="handleMouseEvent"
       @mousemove="handleMouseEvent">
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
