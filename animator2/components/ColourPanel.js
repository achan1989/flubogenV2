/**
 * Active colour, picker, and global palette.
 */

import { ref, useTemplateRef, computed } from 'vue';
import ColourPalette from "/components/ColourPalette.js";
import { Rgb } from "/state/Animation.js";


export default {
  props: {},

  components: {
    ColourPalette,
  },

  setup(props, context) {
    const currentColourHex = ref("#ff0000");
    const currentColourRgb = computed(() => { return Rgb.fromHexString(currentColourHex.value); });
    const paletteComponent = useTemplateRef("palette");

    return {
      currentColourHex,
      currentColourRgb,
      paletteComponent,
    };
  },

  template: /*html*/ `
  <div class="flex-row center buttonspaced">
    Current colour: <input type="color" v-model="currentColourHex">
    <button @click="paletteComponent.add(currentColourHex)">Add this to palette</button>
  </div>
  <ColourPalette ref="palette" @choseColour="(colourHex) => currentColourHex = colourHex" />
  `
}
