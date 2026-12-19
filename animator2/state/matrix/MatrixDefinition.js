/**
 * Defines the shape and composition of an LED matrix.
 */
export class MatrixDefinition {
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
   * Access as `leds[row][column]`.
   * @type {boolean[][]}
   */
  leds = [];

  get nRows() { return this.leds.length; }
  get nCols() { return this.leds[0].length; }

  /**
   * Is an LED present in the given position?
   * @param {Number} rowIdx
   * @param {Number} colIdx
   * @returns {Boolean}
   */
  isLedPresent(rowIdx, colIdx) {
    if (rowIdx < 0 || rowIdx >= this.nRows) return false;
    if (colIdx < 0 || colIdx >= this.nCols) return false;
    return this.leds[rowIdx][colIdx];
  }

  /**
   * Create a new MatrixDefinition with various configuration options.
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
      const leds = config["leds"];
      MatrixDefinition.validateLeds(leds);
      this.leds = leds;
    }
    else {
      // Create a matrix of the given dimensions, with all LEDs not present.
      if (!(hasRowDim && hasColDim)) {
        throw new Error("Must provide leds, or both nRows and nCols");
      }
      const nRows = config["nRows"];
      const nCols = config["nCols"];
      MatrixDefinition.validateDimension(nRows);
      MatrixDefinition.validateDimension(nCols);
      this.leds = [];
      for (let row = 0; row < nRows; row++) {
        const rowLeds = new Array(nCols);
        rowLeds.fill(false, 0, nCols);
        this.leds.push(rowLeds);
      }
    }
  }

  static validateDimension(n) {
    if (!Number.isInteger(n)) { throw new Error("Matrix dimension must be an integer"); }
    if (n < 1) { throw new Error("Matrix dimension must be at least 1"); }
  }

  static validateLeds(leds) {
    if (!Array.isArray(leds)) { throw new Error("Not an array"); }
    if (leds.length < 1) { throw new Error("Empty array"); }

    const rowLengths = [];
    for (let rowNum = 0; rowNum < leds.length; rowNum++) {
      const row = leds[rowNum];
      if (!Array.isArray(row)) { throw new Error(`Row ${rowNum} is not an array`); }
      rowLengths.push(row.length);
      for (let colNum = 0; colNum < row.length; colNum++) {
        const ledDef = row[colNum];
        if (typeof ledDef !== "boolean") { throw new Error(`Row ${rowNum} col ${colNum} is not a bool`); }
      }
    }

    if (rowLengths.length < 1) { throw new Error("No columns"); }
    const expectedNumCols = rowLengths[0];
    if (rowLengths.some((n) => n === 0)) { throw new Error("A row has no columns"); }
    if (!rowLengths.every((n) => n === expectedNumCols)) {
      throw new Error("Not all rows have the same number of columns");
    }
  }
}
