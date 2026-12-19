import Array2d from "/state/matrix/Array2d.js";


const PRIVATE_CONSTRUCTOR_KEY = Symbol();


/**
 * Defines how the LEDs in a MatrixGeometry are wired.
 */
export class MatrixWiring {
  /**
   * The wiring order of the LEDs in a matrix.
   * Contiguous integers starting at zero (earliest), or `null`.
   * `null` is for LEDs that are not present, or LEDs that are present but have not had their order
   * set yet.
   *
   * Has the matrix dimensions provided in the constructor.
   * Note: this potentially includes storage for LEDs that aren't present in a MatrixGeometry.
   * Setting their order is not immediately harmful, but will result in an invalid wiring order
   * when attempting to validate against that MatrixGeometry.
   * @type {Array2d.<Number>}
   */
  _order;

  constructor(key, order) {
    if (key !== PRIVATE_CONSTRUCTOR_KEY) {
      throw new Error("Ctor is private. Use newFromNative2dArray() or newWithDimensions() instead.");
    }
    this._order = order;
  }

  /**
   * Create a MatrixWiring from a native 2d array containing a wiring order.
   *
   * The array should be like a MatrixGeometry, with each element holding that LEDs wiring order --
   * starting from zero (earliest) and counting up, or `null` for LEDs that are not present.
   * @param {Number[][]} arr
   * @returns {MatrixWiring}
   */
  static newFromNative2dArray(arr) {
    const order = Array2d.fromNativeArrays(arr, (value) => {
      return Number.isSafeInteger(value) && value >= 0;
    });
    return new MatrixWiring(PRIVATE_CONSTRUCTOR_KEY, order);
  }

  /**
   * Create an empty (unwired) MatrixWiring with given dimensions.
   * @param {Number} nRows
   * @param {Number} nCols
   */
  static newWithDimensions(nRows, nCols) {
    const order = new Array2d(nRows, nCols, null);
  }
}
