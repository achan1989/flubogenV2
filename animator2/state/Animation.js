import { appState } from "/state/AppState.js";
import { Enum } from "/scripts/Enum.js";
import Array2d from "/state/matrix/Array2d.js";
import { Configuration as ChannelConfig } from "/state/Channel.js";


/**
 * Defines an animation across multiple matrices.
 */
export class Animation {
  /**
   * 36000 is enough for 10 minutes at 60 fps.
   */
  static get MAX_NUM_FRAMES() { return 36000; }

  static get MAX_FPS() { return 200; }

  static validateFps(value) {
    if (!Number.isSafeInteger(value)) { throw new Error("Not an integer"); }
    if (value < 1) { throw new Error("Must be at least 1"); }
    if (value > Animation.MAX_FPS) { throw new Error(`Maximum ${Animation.MAX_FPS}`); }
  }

  get numFrames() { return this._numFrames; }
  setNumFrames(n) {
    if (!Number.isSafeInteger(n)) { throw new Error("Not an integer"); }
    if (n < 1) { throw new Error("Must be at least 1"); }
    if (n > Animation.MAX_NUM_FRAMES) { throw new Error(`Too high (limit ${Animation.MAX_NUM_FRAMES})`); }
    this._numFrames = n;
    this._ensureFrameStorage();
  }
  _numFrames;

  /**
   * Get the FrameList for a particular named matrix.
   * @param {string} name
   * @returns {FrameList}
   */
  framesForMatrix(name) {
    const frames = this._matricesFrames.get(name);
    if (frames === unefined) { throw new Error(`No such matrix named '${name}'`); }
    return frames;
  }
  /**
   * A FrameList for each matrix, stored by matrix name.
   * @type {Map.<string, FrameList>}
   */
  _matricesFrames;

  /**
   * Get the settings for a particular named matrix.
   * @param {string} name
   * @returns {AnimationMatrixSetting}
   */
  settingsForMatrix(name) {
    const settings = this._matricesSettings.get(name);
    if (settings === unefined) { throw new Error(`No such matrix named '${name}'`); }
    return settings;
  }
  /**
   * The settings for each matrix, stored by matrix name.
   * @type {Map.<string, AnimationMatrixSetting>}
   */
  _matricesSettings;

  get fps() { return this._fps; }
  set fps(n) {
    Animation.validateFps(n);
    this._fps = n;
  }
  _fps;

  /**
   * Create an empty animation with a single empty frame.
   * @param {ProtogenDefinition} protogenDef
   */
  constructor(protogenDef) {
    this._numFrames = 1;
    this._matricesFrames = new Map();
    this._matricesSettings = new Map();
    this._fps = 1;

    for (const channel of protogenDef._channels) {
      switch (channel.configuration) {
        case ChannelConfig.SERIAL:
          for (const matrixDef of channel._matrixDefs) {
            const frames = new FrameList(matrixDef._geometry);
            this._matricesFrames.set(matrixDef.name, frames);
            this._matricesSettings.set(matrixDef.name, new AnimationMatrixSetting());
          }
          break;

        case ChannelConfig.PARALLEL:
          // NOTE: in the parallel case it would be sufficient to store a single FrameList for
          // one of the matrices, and calculate the display pattern for the others based on their
          // wirings.
          // I haven't done that (yet?), as that requires some additional up-front complexity that
          // I don't want to touch right now.
          for (const matrixDef of channel._matrixDefs) {
            const frames = new FrameList(matrixDef._geometry);
            this._matricesFrames.set(matrixDef.name, frames);
          }
          // Since all matrices are wired in parallel, it doesn't make sense to offer settings
          // per matrix -- the whole channel has to share the same settings.
          this._matricesSettings.set(channel.getChannelLabel(), new AnimationMatrixSetting());
          break;

        default:
          throw new Error(`unexpected channel configuration '${channel.configuration}'`);
      }
    }
  }

  /**
   * Insert a blank frame at `index` (pushing the existing frame one later), for all matrices.
   * @param {Number} index
   */
  addFrameAt(index) {
    if (this.numFrames === Animation.MAX_NUM_FRAMES) {
      throw new Error(`Too many frames (limit ${Animation.MAX_NUM_FRAMES})`);
    }
    this._forAllMatricesFrameList((frameList, matrixDef) => {
      frameList.addFrameAt(index, matrixDef);
    });
    this.setNumFrames(this.numFrames + 1);
  }

  /**
   * Insert a blank frame after `index`, for all matrices.
   * @param {Number} index
   */
  addFrameAfter(index) {
    if (this.numFrames === Animation.MAX_NUM_FRAMES) {
      throw new Error(`Too many frames (limit ${Animation.MAX_NUM_FRAMES})`);
    }
    this._forAllMatricesFrameList((frameList, matrixDef) => {
      frameList.addFrameAfter(index, matrixDef);
    });
    this.setNumFrames(this.numFrames + 1);
  }

  /**
   * Clear the frame (set to all-black) at `index`, for all matrices.
   * @param {Number} index
   */
  clearFrameAt(index) {
    this._forAllMatricesFrameList((frameList, matrixDef) => {
      frameList.clearFrameAt(index);
    });
  }

  /**
   * Remove the frame at `index`, for all matrices.
   * @param {Number} index
   */
  removeFrameAt(index) {
    this._forAllMatricesFrameList((frameList, matrixDef) => {
      frameList.removeFrameAt(index);
    });
    this.setNumFrames(this.numFrames - 1);
  }

  /**
   * Clone the frame at `index`, for all matrices.
   * @param {Number} index
   * @returns {FrameList[]} a list of one FrameList per matrix.
   */
  cloneFrameForCopyPaste(index) {
    const clonedMatricesFrames = [];
    for (const matrixFrameList of this._matricesFrames) {
      clonedMatricesFrames.push(matrixFrameList.cloneFrameForCopyPaste(index));
    }
    return clonedMatricesFrames;
  }

  /**
   * Paste a copied frame into `index`, for all matrices.
   * @param {Number} index
   * @param {FrameList[]} clonedFrameList From `cloneFrameForCopyPaste()`
   */
  pasteFrameInto(index, clonedFrameList) {
    if (clonedFrameList.length !== this._matricesFrames.length) {
      throw new Error("Invalid paste source, wrong matrices count");
    }
    for (let matrixIdx = 0; matrixIdx < this._matricesFrames.length; matrixIdx++) {
      const srcFrameList = clonedFrameList[matrixIdx];
      const dstFrameList = this._matricesFrames[matrixIdx];
      dstFrameList.pasteFrameInto(index, srcFrameList);
    }
  }

  /**
   * When the user changes numFrames, ensure there are that many frames in each matrix's FrameList.
   */
  _ensureFrameStorage() {
    const n = this._numFrames;
    this._forAllMatricesFrameList((frameList, matrixDef) => {
      frameList._ensureFrameStorage(n, matrixDef);
    });
  }

  /**
   * For each matrix, execute a provided function on its FrameList.
   * @param {*} callbackFn Of the form (frameList, matrixDef) => {...}
   */
  _forAllMatricesFrameList(callbackFn) {
    // A bit dodgy -- we're reading global state that includes ourself, and the modules have a
    // circular dependency. But this is more ergonomic to use than requiring the protogenDef as
    // as a parameter.
    const protogenDef = appState.protogenDef;

    // Increasingly dodgy. We rely on the protogenDef.matrices having not changed between now and
    // the time this Animation was first created. That's probably fine now, but
    // TODO: could do with revisiting this once we start implementing custom matrices.
    protogenDef.matrices.forEach((matrixDef, index) => {
      const frameList = this.framesForMatrix(index);
      callbackFn(frameList, matrixDef);
    });
  }
}

/**
 * A list of frames for a single matrix.
 */
export class FrameList {
   /** @type {Frame[]} */
  _frames;

  /**
   * Create a list comprising a single empty frame.
   * @param {MatrixGeometry} matrixGeometry
   */
  constructor(matrixGeometry) {
    this._frames = [];
    this._frames.push(new Frame(matrixGeometry));
  }

  /**
   * Get a particular frame.
   * @param {Number} n
   * @returns {Frame}
   */
  frame(n) {
    return this._frames[n];
  }

  /**
   * Insert a blank frame at `index`, pushing the existing frame one later.
   * @param {Number} index
   * @param {MatrixGeometry} matrixGeometry
   */
  addFrameAt(index, matrixGeometry) {
    if (!Number.isSafeInteger(index) || index < 0) { throw new Error("Bad index"); }
    if (this._frames.at(index) === undefined) { throw new Error("Bad index"); }
    this._frames.splice(index, 0, new Frame(matrixGeometry));
  }

  /**
   * Insert a blank frame after `index`.
   * @param {Number} index
   * @param {MatrixGeometry} matrixGeometry
   */
  addFrameAfter(index, matrixGeometry) {
    if (!Number.isSafeInteger(index) || index < 0) { throw new Error("Bad index"); }
    if (this._frames.at(index) === undefined) { throw new Error("Bad index"); }
    const insertAt = index + 1;
    this._frames.splice(insertAt, 0, new Frame(matrixGeometry));
  }

  /**
   * Clear the frame at `index` to all-black.
   * @param {Number} index
   */
  clearFrameAt(index) {
    if (!Number.isSafeInteger(index) || index < 0) { throw new Error("Bad index"); }
    const frame = this.frame(index);
    if (frame === undefined) { throw new Error("Bad index"); }
    frame.clear();
  }

  /**
   * Remove the frame at `index`.
   * @param {Number} index
   */
  removeFrameAt(index) {
    if (!Number.isSafeInteger(index) || index < 0) { throw new Error("Bad index"); }
    if (this._frames.at(index) === undefined) { throw new Error("Bad index"); }
    this._frames.splice(index, 1);
  }

  /**
   * Clone the frame at `index` and place it into a new FrameList (at index 0).
   * @param {Number} index
   * @returns {FrameList}
   */
  cloneFrameForCopyPaste(index) {
    if (!Number.isSafeInteger(index) || index < 0) { throw new Error("Bad index"); }
    const frame = this._frames.at(index);
    if (frame === undefined) { throw new Error("Bad index"); }

    const hackedDef = {nRows: 1, nCols: 1};
    const newFrameList = new FrameList(hackedDef);
    newFrameList._frames[0] = frame.clone();
    return newFrameList;
  }

  /**
   * Paste a copied frame into `index`.
   * @param {Number} index
   * @param {FrameList} clonedFrameList From `cloneFrameForCopyPaste()`
   */
  pasteFrameInto(index, clonedFrameList) {
    if (clonedFrameList._frames.length !== 1) {
      throw new Error("Invalid paste source, not a single frame");
    }
    if (!Number.isSafeInteger(index) || index < 0) { throw new Error("Bad index"); }
    if (this._frames.at(index) === undefined) { throw new Error("Bad index"); }
    this._frames[index] = clonedFrameList._frames[0].clone();
  }

  /**
   * Ensure there are that many frames in the FrameList.
   * @param {Number} n
   * @param {MatrixGeometry} matrixGeometry
   */
  _ensureFrameStorage(n, matrixGeometry) {
    const startingLength = this._frames.length;
    if (startingLength === n) { return; }

    if (startingLength < n) {
      const deficit = n - startingLength;
      for (let i = 0; i < deficit; i++) {
        this._frames.push(new Frame(matrixGeometry));
      }
    }

    if (startingLength > n) {
      // Remove all items from index n onward.
      this._frames.splice(n);
    }
  }
}

/**
 * A frame of animation for a single matrix.
 */
export class Frame {
  /**
   * The colour of each LED in the matrix.
   *
   * Has the dimensions of the MatrixGeometry provided in the constructor.
   * Note: this includes storage for LEDs that aren't present in the MatrixGeometry. Setting their
   * colours is harmless but meaningless.
   * @type {Array2d.<Rgb>}
   */
  leds;

  /**
   * Create a new empty Frame.
   * It matches the shape of the matrix, and all LEDs are black.
   * @param {MatrixGeometry} matrixGeometry
   */
  constructor(matrixGeometry) {
    this.leds = new Array2d(matrixGeometry.nRows, matrixGeometry.nCols, () => new Rgb(0, 0, 0));
  }

  /**
   * Clear the frame to all-black.
   */
  clear() {
    this.leds.forEach((led) => led.clear());
  }

  /**
   * Fill the frame with a single colour.
   * @param {Rgb} rgb
   */
  fill(rgb) {
    this.leds.forEach((led) => led.setFrom(rgb));
  }

  /**
   * Make a deep clone of this frame.
   * @returns {Frame}
   */
  clone() {
    // Avert your eyes...
    const nRows = this.leds.nRows;
    const nCols = this.leds.nCols;
    const hackedDef = {nRows, nCols};
    const clone = new Frame(hackedDef);
    for (let rowNum = 0; rowNum < nRows; rowNum++) {
      for (let colNum = 0; colNum < nCols; colNum++) {
        const srcLed = this.leds.get(rowNum, colNum);
        const dstLed = clone.leds.get(rowNum, colNum);
        dstLed.setFrom(srcLed);
      }
    }
    return clone;
  }

  getLed(rowIdx, colIdx) {
    return this.leds.get(rowIdx, colIdx);
  }

  iterRows() {
    return this.leds.iterRows();
  }
}

/**
 * A colour value.
 */
export class Rgb {
  get r() { return this._r; }
  set r(value) {
    if (!Number.isInteger(value) || value < 0 || value > 255) {
      throw new Error(`Invalid rgb component: ${value}`);
    }
    this._r = value;
  }
  _r;

  get g() { return this._g; }
  set g(value) {
    if (!Number.isInteger(value) || value < 0 || value > 255) {
      throw new Error(`Invalid rgb component: ${value}`);
    }
    this._g = value;
  }
  _g;

  get b() { return this._b; }
  set b(value) {
    if (!Number.isInteger(value) || value < 0 || value > 255) {
      throw new Error(`Invalid rgb component: ${value}`);
    }
    this._b = value;
  }
  _b;

  setRgb(r, g, b) {
    this.r = r;
    this.g = g;
    this.b = b;
  }

  setFrom(otherRgb) {
    this.r = otherRgb.r;
    this.g = otherRgb.g;
    this.b = otherRgb.b;
  }

  clear() {
    this._r = 0;
    this._g = 0;
    this._b = 0;
  }

  /**
   * Like "rgb(31 120 50)"
   * @returns {String}
   */
  asCssRgb() {
    return `rgb(${this.r} ${this.g} ${this.b})`;
  }

  constructor(r, g, b) {
    this.setRgb(r, g, b);
  }

  /**
   * Parse a hex colour string to an Rgb object.
   * Handles strings of the form #RGB #RGBA #RrGgBb #RrGgBbAa, though the alpha value is ignored.
   * @param {String} hexString 
   */
  static fromHexString(hexString) {
    // From https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hex-color
    // the three-value and four-value syntax means each component's number is duplicated:
    // 2 means 22.

    if (typeof hexString !== "string") { throw new Error("Not a string"); }
    if (!hexString.substring(0, 1) === "#") { throw new Error("Not a hex string"); }
    const nValues = hexString.length - 1;
    if (![3, 4, 6, 8].includes(nValues)) { throw new Error("Bad hex string form"); }

    const chars = Array.from(hexString);
    chars.shift(); // Drop the leading hash
    let components;

    // Duplicate the numbers in the short-form cases.
    if ([3, 4].includes(nValues)) {
      components = chars.map((c) => c + c);
    }
    // Extract the first 3 components in the long-form cases.
    else {
      components = [];
      for (let i=0; i<6; i+=2) {
        components.push(chars[i] + chars[i+1]);
      }
    }

    // We now have 3 or 4 long-form components, with the optional 4th being alpha.
    // Drop it, if it exists.
    if (components.length === 4) { components.pop(); }

    const [r, g, b] = components.map((hexComponent) => parseInt(hexComponent, 16));
    return new Rgb(r, g, b);
  }
}

/** The settings for a matrix in a specific animation. */
export class AnimationMatrixSetting {
  /** @type {MatrixUse} */
  matrixUse;
  /** @type {string} */
  fixedColour;

  constructor(matrixUse = MatrixUse.ANIMATED, fixedColour = "#00ad00") {
    this.matrixUse = MatrixUse.parse(matrixUse);
    Rgb.fromHexString(fixedColour);
    this.fixedColour = fixedColour;
  }

  setFrom(other) {
    this.matrixUse = other.matrixUse;
    this.fixedColour = other.fixedColour;
  }
}

/**
 * Specifies how a matrix will be used in an animation.
 * ANIMATED = can be animated.
 * FIXED_COLOUR = all LEDs fixed at a solid colour.
 * OFF = all LEDs off.
 */
export const MatrixUse = Enum("ANIMATED", "FIXED_COLOUR", "OFF");
