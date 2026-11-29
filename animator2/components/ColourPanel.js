/**
 * Active colour, picker, and global palette.
 */

import { ref, useTemplateRef } from 'vue';
import ColourPalette from "/components/ColourPalette.js";


export default {
  props: {},

  components: {
    ColourPalette,
  },

  setup(props, context) {
    const currentColourHex = ref("#ff0000");
    const paletteComponent = useTemplateRef("palette");

    return {
      currentColourHex,
      paletteComponent,
    };
  },

  template: /*html*/ `
  <span>
    Current colour: <input type="color" v-model="currentColourHex">
    <button @click="paletteComponent.add(currentColourHex)">Add this to palette</button>
  </span>
  <ColourPalette ref="palette" @choseColour="(colourHex) => currentColourHex = colourHex" />
  `
}
