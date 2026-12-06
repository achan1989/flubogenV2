/**
 * Global colour palette.
 */

import { ref, computed } from 'vue';


const globalPalette = ref(new Set([
  "#9400d3", "#4b0082", "#0000ff", "#00ff00", "#ffff00", "#ff7f00", "#ff0000",
]));


const PaletteEntry = {
  props: {
    colourHex: {
      type: String,
      required: true,
    },
  },

  setup(props, context) {
    const style = computed(() => {
      return {
        backgroundColor: props.colourHex,
        color: `contrast-color(${props.colourHex})`,
      };
    });

    return {
      style,
    };
  },

  template: /*html*/ `
  <div class="palette-entry" :style >{{colourHex}}</div>
  `
}


export default {
  props: {},
  emits: ["choseColour"],

  components: {
    PaletteEntry,
  },

  setup(props, context) {
    function add(colourHex) {
      globalPalette.value.add(colourHex);
    };

    return {
      globalPalette,
      add,
    };
  },

  template: /*html*/ `
  <div class="palette">
    <PaletteEntry
      v-for="colourHex in globalPalette.values()"
      :colourHex
      @click="$emit('choseColour', colourHex)"
    />
  </div>
  `
}
