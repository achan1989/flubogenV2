/**
 * Defines an animation across multiple matrices.
 */
export class Animation {
  _nFrames;

  /**
   * For each matrix, a list of frames.
   * Access as `_matricesFrames[matrix_num]`
   */
  _matricesFrames;

  _fps;

  /**
   * Create an empty animation with a single empty frame.
   * @param {ProtogenDefinition} protogenDef
   */
  constructor(protogenDef) {
    this._nFrames = 1;

    this._matricesFrames = [];
    for (const matrixDef of protogenDef.matrices) {
      this._matricesFrames.push(new FrameList(matrixDef));
    }
  }

  /**
   * Get the FrameList for a particular matrix.
   * @param {Number} index Matrix index
   * @returns 
   */
  framesForMatrix(index) {
    return this._matricesFrames[index];
  }
}

/**
 * A list of frames for a single matrix.
 */
export class FrameList {
  _frames;

  /**
   * Create a list comprising a single empty frame.
   * @param {MatrixDefinition} matrixDef
   */
  constructor(matrixDef) {
    this._frames = [];
    this._frames.push(new Frame(matrixDef));
  }

  /**
   * Get a particular frame.
   * @param {Number} n
   * @returns {Frame}
   */
  frame(n) {
    return this._frames[n];
  }
}

/**
 * A frame of animation for a single matrix.
 */
export class Frame {
  /**
   * The shape of the LED matrix, and the colour of each LED.
   * Access as `leds[row][column]`.
   * @type {Rgb[][]}
   */
  leds;

  /**
   * Create a new empty Frame.
   * It matches the shape of the matrix, and all LEDs are black.
   * @param {MatrixDefinition} matrixDef
   */
  constructor(matrixDef) {
    // Trust that the matrix def is valid.
    this.leds = [];
    for (let rowNum = 0; rowNum < matrixDef.nRows; rowNum++) {
      const rowLeds = new Array(matrixDef.nCols);
      for (let colNum = 0; colNum < matrixDef.nCols; colNum++) {
        rowLeds[colNum] = new Rgb(0, 0, 0);
      }
      this.leds.push(rowLeds);
    }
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
}
