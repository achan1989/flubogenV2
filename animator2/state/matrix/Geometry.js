import Array2d from "/state/matrix/Array2d.js";


const PRIVATE_CONSTRUCTOR_KEY = Symbol();


/**
 * Defines the shape and composition of an LED matrix.
 */
export class MatrixGeometry {
  /**
   * Friendly name to refer to this geometry in the editor.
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
   * Is this geometry identical to another?
   * @param {MatrixGeometry} other
   * @returns {boolean}
   */
  isEqual(other) {
    if (!other instanceof MatrixGeometry) { throw new Error("other param is not a MatrixGeometry"); }
    if (this.name !== other.name) return false;
    if ((this.nRows !== other.nRows) || (this.nCols !== other.nCols)) return false;
    let allEqual = true;
    this.leds.forEach((thisPresence, rowIdx, colIdx) => {
      const otherPresence = other.leds.get(rowIdx, colIdx);
      if (thisPresence !== otherPresence) { allEqual = false; }
    });
    return allEqual;
  }

  constructor(key, leds, name) {
    if (key !== PRIVATE_CONSTRUCTOR_KEY) {
      throw new Error("Ctor is private. Use newFromNative2dArray() or newWithDimensions() instead.");
    }

    if (name === undefined) { name = "unnamed matrix"; }
    this.name = name;
    this.leds = leds;
  }

  /**
   * Create a MatrixGeometry from a native 2d array representing the matrix shape and composition.
   *
   * This is of the form `arr[row][column]` with bool values indicating whether each LED is present.
   *
   * @param {Boolean[][]} arr
   * @param {String|undefined} name (optional)
   * @returns {MatrixGeometry}
   */
  static newFromNative2dArray(arr, name) {
    const leds = Array2d.fromNativeArrays(arr, (value) => typeof value === "boolean");
    return new MatrixGeometry(PRIVATE_CONSTRUCTOR_KEY, leds, name);
  }

  /**
   * Create a MatrixGeometry of the given dimensions, with all LEDs not present.
   * @param {Number} nRows 1+
   * @param {Number} nCols 1+
   * @param {String|undefined} name (optional)
   * @returns MatrixGeometry
   */
  static newWithDimensions(nRows, nCols, name) {
    const leds = new Array2d(nRows, nCols, false);
    return new MatrixGeometry(PRIVATE_CONSTRUCTOR_KEY, leds, name);
  }
}
