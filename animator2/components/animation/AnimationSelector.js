/**
 * The foldable animation selector at the top of the Animations tab.
 */

import { ref, computed, useTemplateRef, toValue } from 'vue';
import { appState } from '/state/AppState.js';
import { AnimationKind } from "/state/AnimationCollection.js";
import ModalDialog from "/components/ModalDialog.js";
import { Animation, MatrixUse, AnimationMatrixSetting } from "/state/Animation.js";


const AnimationSettings = {
  props: {
    kind: {
      type: Number,
      required: true,
    },
    index: {
      type: [Number, null],
      default: null,
    },
    matrixDefs: {
      type: Object, // [MatrixDefinition]
      required: true,
    },
    animation: {
      type: Object, // Animation
      required: true,
    },
  },

  components: {
    ModalDialog,
  },

  setup(props, context) {
    const dialogComponent = useTemplateRef("dialog");

    const animation_name = computed(() => {
      switch (props.kind) {
        case AnimationKind.STARTUP:
          return "the startup animation";
        case AnimationKind.IDLE:
          return "the idle animation";
        case AnimationKind.RANDOM:
          return "random animation " + props.index;
        case AnimationKind.COMMAND:
          return "command animation " + props.index;
        default:
          throw new Error(`Invalid kind ${props.kind}`);
      }
    });

    function show() {
      editFps.value = props.animation.fps;
      populateMatricesSettings();
      dialogComponent.value.show();
    }

    // Animation fps.
    // For each matrix definition:
    //   Matrix name
    //   Animation's "matrix use" for that matrix (by index)
    //   The colour, if matrix use == constant_colour

    const maxFps = Animation.MAX_FPS;
    const editFps = ref(1);
    const matricesSettings = ref([]);

    function populateMatricesSettings() {
      const items = [];
      for (const [matrixIdx, matrixDef] of props.matrixDefs.entries()) {
        items.push({
          matrixName: toValue(matrixDef.name),
          matrixUse: ref(toValue(props.animation.settingsForMatrix(matrixIdx).matrixUse)),
          constantColour: ref(toValue(props.animation.settingsForMatrix(matrixIdx).constantColour)),
        });
      }
      matricesSettings.value = items;
    }

    function onDialogConfirm() {
      if (editFps.value !== props.animation.fps) {
        try {
          Animation.validateFps(editFps.value);
          props.animation.fps = editFps.value;
        } catch (err) {
          console.error("Invalid FPS:", err);
          return;
        }
      }

      for (let matrixIdx = 0; matrixIdx < props.matrixDefs.length; matrixIdx++) {
        const liveSettings = props.animation.settingsForMatrix(matrixIdx);
        const dialogSettings = matricesSettings.value[matrixIdx];
        const matrixDef = props.matrixDefs[matrixIdx];

        let validatedDialogSettings;
        try {
          validatedDialogSettings = new AnimationMatrixSetting(
            dialogSettings["matrixUse"], dialogSettings["constantColour"]
          );
        } catch (err) {
          console.error(`Invalid settings for ${matrixDef.name}:`, err);
          return;
        }
        liveSettings.setFrom(validatedDialogSettings);
      }
    }

    function prettyEnumString(estring) {
      const lower = estring.toLowerCase().replaceAll("_", " ");
      const startCapital = estring.at(0).toUpperCase();
      const rest = lower.substring(1);
      return startCapital + rest;
    }

    return {
      MatrixUse,
      dialogComponent,
      animation_name,
      show,
      maxFps,
      editFps,
      matricesSettings,
      onDialogConfirm,
      prettyEnumString,
    };
  },

  template: /* html */ `
  <ModalDialog
    ref="dialog"
    @confirmed="onDialogConfirm"
  >
    <h4>Settings for {{animation_name}}</h4>
    <div>FPS: <input type="number" v-model="editFps" min="1" :max="maxFps" required /></div>
    <br>
    <div class="flex-col">
      <div class="flex-row buttonspaced" v-for="item of matricesSettings">
        <label>{{item.matrixName}}:</label>
        <select v-model="item.matrixUse">
          <option
            v-for="(enum_string, enum_int) of MatrixUse.variants()"
            :value="enum_int"
          >{{prettyEnumString(enum_string)}}</option>
        </select>
        <input type="color" v-model="item.constantColour" v-show="item.matrixUse == MatrixUse.CONSTANT_COLOUR" />
      </div>
    </div>
    <br>
    <div class="flex-row buttonspaced">
      <button @click="dialogComponent.confirm()">Ok</button>
      <button @click="dialogComponent.cancel()">Cancel</button>
    </div>
  </ModalDialog>
  `
}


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

  components: {
    AnimationSettings,
  },

  setup(props, context) {
    const matrixDefs = computed(() => { return appState.protogenDef.matrices; });
    const animation = computed(() => { return appState.animations.get(props.kind, props.index); });
    const settingsComponent = useTemplateRef("settings");

    const isEditing = computed(() => {
      const [kind, index] = appState.animations.currentlyEditingSlot;
      const isEditingThis = (kind === props.kind) && (index === props.index);
      return isEditingThis;
    });

    const buttonSpecs = computed(() => {
      const buttons = [
        ["Edit", () => appState.animations.setCurrentlyEditingSlot(props.kind, props.index)],
        ["⚙️", () => settingsComponent.value.show()],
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
      matrixDefs,
      animation,
      settingsComponent,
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
    <AnimationSettings
      ref="settings"
      :kind :index
      :matrixDefs
      :animation
    />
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
