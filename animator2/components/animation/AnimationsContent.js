/**
 * The animation tab's content.
 */

import { onMounted, onBeforeUnmount } from 'vue';
import AnimationSelector from "/components/animation/AnimationSelector.js";
import AnimationWorkbench from "/components/animation/AnimationWorkbench.js";
import { useShortcuts } from "/state/Shortcuts.js";


export default {
  components: {
    AnimationSelector,
    AnimationWorkbench,
  },

  setup() {
    const shortcuts = useShortcuts();

    function keyboardShortcutListener(evt) {
      const target = evt.target;
      if (target === null) return;
      // Don't treat this as a shortcut when the user is interacting with certain inputs.
      if (target.nodeName === "INPUT") {
        if (["range", "text"].includes(target.type)) return;
      }

      switch (evt.key) {
        case "ArrowRight":
          shortcuts.emit("nextFrame");
          break;
        case "ArrowLeft":
          shortcuts.emit("prevFrame");
          break;
      }
    }

    onMounted(() => {
      document.querySelector("#appRoot").addEventListener("keydown", keyboardShortcutListener);
    });

    onBeforeUnmount(() => {
      document.querySelector("#appRoot").removeEventListener("keydown", keyboardShortcutListener);
    });

    return {};
  },

  template: /*html*/ `
  <AnimationSelector />
  <br/>
  <AnimationWorkbench />
  `
}
