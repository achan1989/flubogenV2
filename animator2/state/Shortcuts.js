/**
 * A mechanism for app-wide shortcuts.
 *
 * In the app root component, or a component that represents a particular application "mode"/subset:
 *   const shortcuts = useShortcuts();
 *   // Then from some DOM keyboard event handler:
 *   shortcuts.emit("someShortcut");
 *
 * In a leaf component's setup():
 *   const shortcuts = useShortcuts();
 *   onMounted(() => shortcuts.addHandler("someShortcut", handleSomeShortcut));
 *   onBeforeUnmount(() => shortcuts.removeHandler("someShortcut", handleSomeShortcut));
 */

class ShortcutManager {
  _handlers = new Map();

  addHandler(shortcutName, handler) {
    if (typeof shortcutName !== "string") { throw new Error("shortcutName must be a string"); }
    const handlers = this._handlers.getOrInsert(shortcutName, []);
    if (handlers.includes(handler)) return;
    handlers.push(handler);
  }

  removeHandler(shortcutName, handler) {
    const handlers = this._handlers.get(shortcutName);
    if (handlers === undefined) {
      console.error(`No such handler for shortcut '${shortcutName}'`);
      return;
    }

    const idx = handlers.indexOf(handler);
    if (idx === -1) {
      console.error(`No such handler for shortcut '${shortcutName}'`);
    }
    else {
      handlers.splice(idx, 1);
    }
  }

  emit(shortcutName) {
    const handlers = this._handlers.get(shortcutName);
    if (handlers === undefined) return; // no registered handlers
    for (const handler of handlers) {
      handler();
    }
  }
}

const shortcuts = new ShortcutManager();

// Beware: returns a bare JS object, not a ref.
export function useShortcuts() {
  return shortcuts;
}
