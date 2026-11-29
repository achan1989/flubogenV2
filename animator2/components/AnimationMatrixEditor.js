/**
 * The animation editor for one matrix.
 */

import { appState } from '/state/AppState.js';


export default {
  props: {
    matrix: {
      required: true,
    },
    index: {
      type: Number,
      required: true,
    },
  },

  components: {},

  setup() {
    return {};
  },

  template: /*html*/ `
  <p>
  Matrix {{index}} "{{matrix.name}}" ({{matrix.nRows}} rows, {{matrix.nCols}} columns)
  </p>
  `
}
