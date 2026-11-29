/**
 * The foldable animation selector at the top of the Animations tab.
 */

import { ref, computed } from 'vue';
import { appState } from '/state/AppState.js';
import { AnimationKind } from "/state/AnimationCollection.js";

const ListItem = {
  props: {
    name: {
      type: String,
      required: true,
    },
    kind: {
      type: Number,
      required: true,
    },
    index: {
      type: [Number, null],
      default: null,
    },
  },

  setup(props, context) {
    const isEditing = computed(() => {
      const [kind, index] = appState.animations.currentlyEditingSlot;
      const isEditingThis = (kind === props.kind) && (index === props.index);
      return isEditingThis;
    });

    const buttonSpecs = computed(() => {
      const buttons = [
        ["Edit", () => appState.animations.setCurrentlyEditingSlot(props.kind, props.index)],
        ["⚙️", () => console.error("Unimplemented: animation settings")],
      ];

      if (props.kind === AnimationKind.COMMAND) {
        buttons.push(
          ["↑", () => appState.animations.moveCommandUp(props.index)],
          ["↓", () => appState.animations.moveCommandDown(props.index)],
        );
      }
      if ([AnimationKind.RANDOM, AnimationKind.COMMAND].includes(props.kind)) {
        buttons.push(
          ["Delete", () => appState.animations.delete(props.kind, props.index)],
          ["Swap with startup", () => appState.animations.swapWithStartup(props.kind, props.index)],
          ["Swap with idle", () => appState.animations.swapWithIdle(props.kind, props.index)],
        );
      }
      if (props.kind === AnimationKind.RANDOM) {
        buttons.push(
          ["Move to Command", () => appState.animations.moveRandomToCommand(props.index)],
        );
      }
      if (props.kind === AnimationKind.COMMAND) {
        buttons.push(
          ["Move to Random", () => appState.animations.moveCommandToRandom(props.index)],
        );
      }
      return buttons;
    });

    return {
      appState,
      AnimationKind,
      isEditing,
      buttonSpecs,
    };
  },

  template: /*html*/ `
  <li>
    <span :class="{invisible: !isEditing}">📝</span>
    <span>{{name}}</span>
    <span>
      <button v-for="[text, clickHandler] in buttonSpecs" @click="clickHandler">{{text}}</button>
    </span>
  </li>
  `
}


export default {
  components: {
    ListItem,
  },

  setup(props, context) {
    return {
      appState,
      AnimationKind,
    };
  },

  template: /*html*/ `
  <details class="animation-selector" open><summary>Animation Selector</summary>
    <p>Intro text goes here</p>

    <h3>Special animations</h3>
    <ul class="animationSelectorList">
      <ListItem name="Startup animation" :kind="AnimationKind.STARTUP" />
      <ListItem name="Idle animation" :kind="AnimationKind.IDLE" />
    </ul>

    <h3>Random animations</h3>
    <ul class="animationSelectorList">
      <ListItem
        v-for="(_animation, index) in appState.animations.randomAnimations.values()"
        :name="'Random ' + index"
        :kind="AnimationKind.RANDOM"
        :index
      />
    </ul>
    <button @click="appState.animations.newAtEnd(AnimationKind.RANDOM)">New</button>

    <h3>Command animations</h3>
    <ul class="animationSelectorList">
      <ListItem
        v-for="(_animation, index) in appState.animations.commandAnimations.values()"
        :name="'Command ' + index"
        :kind="AnimationKind.COMMAND"
        :index
      />
    </ul>
    <button @click="appState.animations.newAtEnd(AnimationKind.COMMAND)">New</button>
  </details>
  `
}
