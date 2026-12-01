import { appState } from "/state/AppState.js";
import { Animation } from "/state/Animation.js";
import { Enum } from "/scripts/Enum.js";


export const AnimationKind = Enum("STARTUP", "IDLE", "RANDOM", "COMMAND");

/**
 * Holds all of the animations in the project.
 */
export class AnimationCollection {

  /* --------- Simple properties --------- */

  /** @type {Animation} */
  _startupAnimation;
  /** @type {Animation} */
  _idleAnimation;

  get randomAnimations() { return this._randomAnimations; }
  /** @type {AnimationList} */
  _randomAnimations;

  get commandAnimations() { return this._commandAnimations; }
  /** @type {AnimationList} */
  _commandAnimations;

  /**
   * Which animation is being edited.
   * Of the form [AnimationKind, index | null]
   */
  get currentlyEditingSlot() { return this._currentlyEditingSlot; }
  /**
   * Set which animation is being edited.
   * @param {AnimationKind} kind
   * @param {Number | null} index Null for the startup and idle animation.
   */
  setCurrentlyEditingSlot(kind, index) {
    const kindEnum = AnimationKind.parse(kind);
    if ([AnimationKind.STARTUP, AnimationKind.IDLE].includes(kindEnum) && index !== null) {
      throw new Error(`Can't setCurrentlyEditingSlot(${kind}, ${index}) with an index for the startup or idle animation.`);
    }
    if (![AnimationKind.STARTUP, AnimationKind.IDLE].includes(kindEnum) && (typeof index !== "number")) {
      throw new Error(`Can't setCurrentlyEditingSlot(${kind}, ${index}) with a non-number index.`);
    }
    this._currentlyEditingSlot = [kindEnum, index];
  }

  /**
   * The animation that is being edited.
   * @return {Animation}
   */
  get currentlyEditing() {
    const [kind, index] = this.currentlyEditingSlot;
    switch (kind) {
      case AnimationKind.STARTUP:
        return this._startupAnimation;
      case AnimationKind.IDLE:
        return this._idleAnimation;
      default:
        return this.listForKind(kind).atIndex(index);
    }
  }

  /**
   * A friendly title for the animation being edited.
   * @returns {String}
   */
  get currentlyEditingTitle() {
    const [kind, idx] = this.currentlyEditingSlot;
    switch (kind) {
      case AnimationKind.STARTUP:
        return "Startup animation";
      case AnimationKind.IDLE:
        return "Idle animation";
      case AnimationKind.RANDOM:
        return "Random " + idx;
      case AnimationKind.COMMAND:
        return "Command " + idx;
      default:
        throw new Error(`Invalid kind ${kind}`);
    }
  }

  /* --------- More complex stuff --------- */

  /**
   * Create and return an animation collection for a new project.
   * It has an empty startup animation and idle animation, and no others.
   * @param {ProtogenDefinition} protogenDef The protogen definition at the time of creation.
   * @returns {AnimationCollection}
   */
  static forNewProject(protogenDef) {
    // Important: don't modify or store this protogenDef.
    // Just use it to create the initial animations then throw it away.

    const collection = new AnimationCollection();

    collection._startupAnimation = new Animation(protogenDef);
    collection._idleAnimation = new Animation(protogenDef);
    collection._randomAnimations = new AnimationList();
    collection._commandAnimations = new AnimationList();

    collection.setCurrentlyEditingSlot(AnimationKind.STARTUP, null);

    return collection;
  }

  /**
   * Add an empty animation to the end of a list.
   * @param {AnimationKind} kind RANDOM or COMMAND only.
   */
  newAtEnd(kind) {
    if (![AnimationKind.RANDOM, AnimationKind.COMMAND].includes(kind)) {
      throw new Error(`Can't add an animation of kind ${kind}`);
    }
    // A bit dodgy -- we're reading global state that includes ourself, and the modules have a
    // circular dependency. But this is more ergonomic to use than requiring the protogenDef as
    // as a parameter.
    this.listForKind(kind)._newAtEnd(appState.protogenDef);
  }

  /**
   * Delete an animation from a list.
   * @param {AnimationKind} kind RANDOM or COMMAND only.
   * @param {Number} index
   */
  delete(kind, index) {
    if (![AnimationKind.RANDOM, AnimationKind.COMMAND].includes(kind)) {
      throw new Error(`Can't delete an animation of kind ${kind}`);
    }
    this.listForKind(kind)._removeAtIndex(index);
    this._resolveCurrentlyEditing(kind, index);
  }

  /**
   * Move a Command animation up.
   * @param {Number} index
   */
  moveCommandUp(index) {
    if (this._commandAnimations._moveUp(index)) {
      const [currentKind, currentIdx] = this.currentlyEditingSlot;
      if (currentKind === AnimationKind.COMMAND) {
        if (index === currentIdx) {
          this.setCurrentlyEditingSlot(currentKind, index - 1);
        }
        else if (index - 1 === currentIdx) {
          this.setCurrentlyEditingSlot(currentKind, index);
        }
      }
    }
  }

  /**
   * Move a Command animation down.
   * @param {Number} index
   */
  moveCommandDown(index) {
    if (this._commandAnimations._moveDown(index)) {
      const [currentKind, currentIdx] = this.currentlyEditingSlot;
      if (currentKind === AnimationKind.COMMAND) {
        if (index === currentIdx) {
          this.setCurrentlyEditingSlot(currentKind, index + 1);
        }
        else if (index + 1 === currentIdx) {
          this.setCurrentlyEditingSlot(currentKind, index);
        }
      }
    }
  }

  /**
   * Move a Random animation to the end of the Command list.
   * @param {number} randIndex within the Random list.
   */
  moveRandomToCommand(randIndex) {
    const randAnim = this.randomAnimations._removeAtIndex(randIndex);
    const newCmdIdx = this.commandAnimations._appendAnimation(randAnim) - 1;

    const [currentKind, currentIdx] = this.currentlyEditingSlot;
    if ((currentKind === AnimationKind.RANDOM) && (randIndex === currentIdx)) {
      this.setCurrentlyEditingSlot(AnimationKind.COMMAND, newCmdIdx);
    }
    this._resolveCurrentlyEditing(AnimationKind.RANDOM, randIndex);
  }

  /**
   * Move a Command animation to the end of the Random list
   * @param {number} cmdIndex within the Command list.
   */
  moveCommandToRandom(cmdIndex) {
    const cmdAnim = this.commandAnimations._removeAtIndex(cmdIndex);
    const newRandIdx = this.randomAnimations._appendAnimation(cmdAnim) - 1;

    const [currentKind, currentIdx] = this.currentlyEditingSlot;
    if ((currentKind === AnimationKind.COMMAND) && (cmdIndex === currentIdx)) {
      this.setCurrentlyEditingSlot(AnimationKind.RANDOM, newRandIdx);
    }
    this._resolveCurrentlyEditing(AnimationKind.COMMAND, cmdIndex);
  }

  /**
   * Swap a Random or Command animation with the startup animation.
   * @param {AnimationKind} kind the source list.
   * @param {number} index within the source list.
   */
  swapWithStartup(kind, index) {
    if (![AnimationKind.RANDOM, AnimationKind.COMMAND].includes(kind)) {
      throw new Error(`Can't swap an animation of kind ${kind}`);
    }

    const oldStartup = this._startupAnimation;
    const list = this.listForKind(kind);
    this._startupAnimation = list._replaceAtIndex(index, oldStartup);

    const [currentKind, currentIdx] = this.currentlyEditingSlot;
    if ((kind === currentKind) && (index === currentIdx)) {
      this.setCurrentlyEditingSlot(AnimationKind.STARTUP, null);
    }
    else if (currentKind === AnimationKind.STARTUP) {
      this.setCurrentlyEditingSlot(kind, index);
    }
  }

  /**
   * Swap a Random or Command animation with the idle animation.
   * @param {AnimationKind} kind the source list.
   * @param {number} index within the source list.
   */
  swapWithIdle(kind, index) {
    if (![AnimationKind.RANDOM, AnimationKind.COMMAND].includes(kind)) {
      throw new Error(`Can't swap an animation of kind ${kind}`);
    }

    const oldIdle = this._idleAnimation;
    const list = this.listForKind(kind);
    this._idleAnimation = list._replaceAtIndex(index, oldIdle);

    const [currentKind, currentIdx] = this.currentlyEditingSlot;
    if ((kind === currentKind) && (index === currentIdx)) {
      this.setCurrentlyEditingSlot(AnimationKind.IDLE, null);
    }
    else if (currentKind === AnimationKind.IDLE) {
      this.setCurrentlyEditingSlot(kind, index);
    }
  }

  /**
   * When an animation is removed from a list, currentlyEditingSlot can become stale or invalid.
   * Pick a new value if necessary.
   * @param {*} removedKind
   * @param {*} removedIdx
   */
  _resolveCurrentlyEditing(removedKind, removedIdx) {
    console.assert([AnimationKind.RANDOM, AnimationKind.COMMAND].includes(removedKind));
    const [currentKind, currentIdx] = this._currentlyEditingSlot;
    if (currentKind !== removedKind) return;

    const theList = this.listForKind(currentKind);

    if (theList.length == 0) {
      // None left, choose startup
      this.setCurrentlyEditingSlot(AnimationKind.STARTUP, null);
    }
    else if (removedIdx < currentIdx) {
      // Removed before, decrement
      this.setCurrentlyEditingSlot(currentKind, currentIdx - 1);
    }
    else if (removedIdx > currentIdx) {
      // Removed after, noop
    }
    else if (removedIdx === currentIdx) {
      if (removedIdx >= theList.length) {
        // Deleted last, use new last
        this.setCurrentlyEditingSlot(currentKind, theList.length - 1);
      }
      else {
        // Deleted current, keep index
      }
    }
  }

  /**
   * Get the animation list for a particular kind of animation.
   * Valid for RANDOM or COMMAND only.
   * @param {AnimationKind} kind
   * @returns {Animation[]}
   */
  listForKind(kind) {
    switch (kind) {
      case AnimationKind.STARTUP:
        throw new Error("Startup animation has no list");
      case AnimationKind.IDLE:
        throw new Error("Idle animation has no list");
      default:
        throw new Error(`Invalid kind ${kind}`);

      case AnimationKind.RANDOM:
        return this._randomAnimations;
      case AnimationKind.COMMAND:
        return this._commandAnimations;
    }
  }

  /**
   * Get an animation.
   * @param {AnimationKind} kind
   * @param {Number | null} index Null for the startup and idle animation.
   * @returns {Animation}
   */
  get(kind, index) {
    switch (kind) {
      case AnimationKind.STARTUP:
        console.assert(index === null);
        return this._startupAnimation;
      case AnimationKind.IDLE:
        console.assert(index === null);
        return this._idleAnimation;
      case AnimationKind.RANDOM:
        return this.randomAnimations.atIndex(index);
      case AnimationKind.COMMAND:
        return this._commandAnimations.atIndex(index);
      default:
        throw new Error(`Invalid animation ${kind} ${index}`);
    }
  }
};


class AnimationList {
  /** @type {Animation[]} */
  _list = [];

  get length() { return this._list.length; }

  /**
   * Get an iterator over the list of animations.
   * @returns {ArrayIterator<Animation>}
   */
  values() {
    return this._list.values();
  }

  /**
   * Get the animation at an index.
   * @param {Number} index
   * @returns {Animation}
   */
  atIndex(index) {
    return this._list[index];
  }

  /**
   * Create an empty animation and add it to the end of the list.
   * @param {ProtogenDefinition} protogenDef
   */
  _newAtEnd(protogenDef) {
    this._list.push(new Animation(protogenDef));
  }

  /**
   * Add an animation to the end of the list.
   * @param {Animation} animation
   * @returns The new length of the list.
   */
  _appendAnimation(animation) {
    return this._list.push(animation);
  }

  /**
   * Remove an animation from the list.
   * @param {Number} idx
   * @returns {Animation} The removed Animation
   */
  _removeAtIndex(idx) {
    if ((idx < 0) || (idx >= this._list.length)) {
      throw new Error(`Can't remove at invalid index: ${idx}`);
    }
    const removed = this._list.splice(idx, 1);
    console.assert(removed.length === 1);
    return removed[0];
  }

  /**
   * Replace an existing animation with a new one, and return the old one.
   * @param {Number} idx to replace at
   * @param {Animation} animation the new replacement
   * @returns The old animation at that index
   */
  _replaceAtIndex(idx, animation) {
    if ((idx < 0) || (idx >= this._list.length)) {
      throw new Error(`Can't replace at invalid index: ${idx}`);
    }
    const existing = this._list[idx];
    this._list[idx] = animation;
    return existing;
  }

  /**
   * Move an item one place earlier.
   * @param {Number} idx 
   * @returns If the move succeeded.
   */
  _moveUp(idx) {
    if (idx == 0) return false;

    const tempAnim = this._list[idx - 1];
    this._list[idx - 1] = this._list[idx];
    this._list[idx] = tempAnim;
    return true;
  }

  /**
   * Move an item one place later.
   * @param {Number} idx 
   * @returns If the move succeeded.
   */
  _moveDown(idx) {
    if (idx == (this._list.length - 1)) return false;

    const tempAnim = this._list[idx + 1];
    this._list[idx + 1] = this._list[idx];
    this._list[idx] = tempAnim;
    return true;
  }
}
