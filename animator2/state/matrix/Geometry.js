import Array2d from "/state/matrix/Array2d.js";


/**
 * Defines the shape and composition of an LED matrix.
 */
export class MatrixGeometry {
  /**
   * Friendly name to refer to this matrix in the editor.
   * @returns {String}
   */
  get name() { return this._name; }
  set name(str) {
    if (typeof str !== "string") { throw new Error("Must be a string"); }
    this._name = str;
  }
  _name;

  /**
   * The shape of the LED matrix, and whether each LED is present (bool).
   * @type {Array2d.<boolean>}
   */
  leds;

  get nRows() { return this.leds.nRows; }
  get nCols() { return this.leds.nCols; }

  /**
   * Is an LED present in the given position?
   * @param {Number} rowIdx
   * @param {Number} colIdx
   * @returns {Boolean}
   */
  isLedPresent(rowIdx, colIdx) {
    try {
      return this.leds.get(rowIdx, colIdx);
    } catch (_err) {
      return false;
    }
  }

  /**
   * Create a new MatrixGeometry with various configuration options.
   *
   * The config is a simple object.
   * The LED configuration can be provided in one of two ways (not both):
   *   * The shape and composition provided directly via `leds`.
   *     This is of the form `leds[row][column]` and a bool indicates if each LED is present.
   *   * Provide `nRows` and `nCols` to define a shape and set all LEDs to not-present.
   * {
   *    name: "optional name",
   *    nRows: 1+,
   *    nCols: 1+,
   *    leds: boolean[][]
   * }
   * @param {Object} config
   */
  constructor(config) {
    if ("name" in config) {
      this.name = config["name"];
    } else {
      this.name = "unnamed matrix";
    }

    const hasRowDim = ("nRows" in config);
    const hasColDim = ("nCols" in config);
    const hasLeds = ("leds" in config);

    if (hasLeds) {
      // Use the provided LED layout.
      if (hasRowDim || hasColDim) {
        throw new Error("Must not provide nRows or nCols when providing leds");
      }
      this.leds = Array2d.fromNativeArrays(config["leds"], (value) => typeof value === "boolean");
    }
    else {
      // Create a matrix of the given dimensions, with all LEDs not present.
      if (!(hasRowDim && hasColDim)) {
        throw new Error("Must provide leds, or both nRows and nCols");
      }
      const nRows = config["nRows"];
      const nCols = config["nCols"];
      this.leds = new Array2d(nRows, nCols, false);
    }
  }
}
