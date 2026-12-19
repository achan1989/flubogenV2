/**
 * A 2D grid of some generic type.
 * @template T
 */
export default class Array2d {
  /**
   * Access as _elements[row][col]
   * @type {T[][]}
   */
  _elements;

  get nRows() { return this._elements.length; }
  get nCols() { return this._elements[0].length; }

  /**
   * Get the element at the given location. Throws on invalid row/col.
   * @param {Number} rowIdx
   * @param {Number} colIdx
   * @returns {T}
   */
  get(rowIdx, colIdx) {
    this._validateRowAndCol(rowIdx, colIdx);
    return this._elements[rowIdx][colIdx];
  }

  /**
   * Get the element at the given location. Returns `undefined` on invalid row/col.
   * @param {Number} rowIdx
   * @param {Number} colIdx
   * @returns {T|undefined}
   */
  getMaybe(rowIdx, colIdx) {
    Array2d.validateIndex(rowIdx);
    Array2d.validateIndex(colIdx);
    if (rowIdx >= this.nRows) return undefined;
    if (colIdx >= this.nCols) return undefined;
    return this._elements[rowIdx][colIdx];
  }

  /**
   * Set the element at the given location. Throws on invalid row/col.
   * @param {Number} rowIdx
   * @param {Number} colIdx
   * @param {T} value
   */
  set(rowIdx, colIdx, value) {
    this._validateRowAndCol(rowIdx, colIdx);
    this._elements[rowIdx][colIdx] = value;
  }

  /**
   * Call a function for each element in the Array2d.
   * @param {function} callbackFn Takes three arguments:
   * `element` -- the current element being processed in the array.
   * `rowIdx` -- its row index.
   * `colIdx` -- its column index.
   */
  forEach(callbackFn) {
    const nRows = this.nRows;
    const nCols = this.nCols;
    for (let rowIdx = 0; rowIdx < nRows; rowIdx++) {
      for (let colIdx = 0; colIdx < nCols; colIdx++) {
        const element = this._elements[rowIdx][colIdx];
        callbackFn(element, rowIdx, colIdx);
      }
    }
  }

  iterRows() {
    return this._elements.values();
  }

  /**
   * Check that a row and column index are valid (exist within _elements).
   * Throws if not.
   * @param {Number} rowIdx
   * @param {Number} colIdx
   */
  _validateRowAndCol(rowIdx, colIdx) {
    Array2d.validateIndex(rowIdx);
    Array2d.validateIndex(colIdx);
    if (rowIdx >= this.nRows) throw new Error("Row index out of range");
    if (colIdx >= this.nCols) throw new Error("Col index out of range");
  }

  /**
   * Create a 2D array, populated with the same value.
   * @param {Number} nRows
   * @param {Number} nCols
   * @param {function|*} initValue Initialise each member with this.
   * A simple value, if it can be trivially copied. Else a function that produces a value.
   */
  constructor(nRows, nCols, initValue) {
    Array2d.validateDimension(nRows);
    Array2d.validateDimension(nCols);

    this._elements = [];
    for (let i = 0; i < nRows; i++) {
      const row = [];
      this._elements.push(row);
      for (let j = 0; j < nCols; j++) {
        if (typeof initValue === "function") {
          row.push(initValue());
        } else {
          row.push(initValue);
        }
      }
    }
  }

  /**
   * Construct an Array2d by copying values from a native 2D array.
   *
   * Values are copied, not cloned. Beware when values are not primitive types.
   * Throws if the native array is invalid -- sparse or jagged arrays, empty arrays, etc.
   * @param {*} arr Source array
   * @param {*} valueValidator Function that validates values in the source array.
   * Either return true/false for valid/invalid, or return nothing for valid and raise an error for invalid.
   * @returns {Array2d}
   */
  static fromNativeArrays(arr, valueValidator) {
    if (!Array.isArray(arr)) { throw new Error("Not an array"); }
    if (arr.length < 1) { throw new Error("Empty array (no rows)"); }
    if (isSparseArray(arr)) { throw new Error("Sparse array!"); }

    const rowLengths = [];
    for (let rowNum = 0; rowNum < arr.length; rowNum++) {
      const row = arr[rowNum];
      if (!Array.isArray(row)) { throw new Error(`Row ${rowNum} is not an array`); }
      if (isSparseArray(row)) { throw new Error(`Sparse array for row ${rowNum}!`); }

      rowLengths.push(row.length);
      for (let colNum = 0; colNum < row.length; colNum++) {
        const value = row[colNum];
        const validationResult = valueValidator(value);
        if (validationResult === undefined) {
          // Nothing returned. Treat it as a pass, since it didn't throw.
        }
        else {
          if (typeof validationResult !== "boolean") {
            throw new Error(`Bad valueValidator. Should return bool or nothing, returned ${typeof validationResult}`);
          }
          if (validationResult !== true) {
            throw new Error(`Validation failed for row ${rowNum} col ${colNum}. Value: '${value}'`);
          }
        }
      }
    }

    if (rowLengths.length < 1) { throw new Error("No columns"); }
    if (rowLengths.some((n) => n === 0)) { throw new Error("A row has no columns"); }
    const expectedNumCols = rowLengths[0];
    if (!rowLengths.every((n) => n === expectedNumCols)) {
      throw new Error("Not all rows have the same number of columns");
    }

    const nRows = arr.length;
    const nCols = rowLengths[0];
    const a2d = new Array2d(nRows, nCols, undefined);
    for (let rowNum = 0; rowNum < nRows; rowNum++) {
      for (let colNum = 0; colNum < nCols; colNum++) {
        a2d.set(rowNum, colNum, arr[rowNum][colNum]);
      }
    }
    return a2d;
  }

  static validateDimension(n) {
    if (!Number.isSafeInteger(n)) { throw new Error("Array dimension must be an integer"); }
    if (n < 1) { throw new Error("Array dimension must be at least 1"); }
  }

  static validateIndex(n) {
    if (!Number.isSafeInteger(n)) { throw new Error("Array index must be an integer"); }
    if (n < 0) { throw new Error("Array index can't be negative"); }
  }
}


function isSparseArray(arr) {
  // Array.filter() ignores any sparse indicies.
  return arr.length > (arr.filter(() => true).length);
}
