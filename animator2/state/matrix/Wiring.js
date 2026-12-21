import Array2d from "/state/matrix/Array2d.js";
import { ProtogenDefinition } from "/state/ProtogenDefinition.js";


const PRIVATE_CONSTRUCTOR_KEY = Symbol();


/**
 * Defines how the LEDs in a MatrixGeometry are wired.
 */
export class MatrixWiring {
  /**
   * Friendly name to refer to this wiring in the editor.
   * @returns {String}
   */
  get name() { return this._name; }
  set name(str) {
    if (typeof str !== "string") { throw new Error("Must be a string"); }
    this._name = str;
  }
  _name;

  /**
   * The name of the MatrixGeometry to which this applies.
   * @returns {String}
   */
  get forGeometryName() { return this._forGeometryName; }
  set forGeometryName(str) {
    if (typeof str !== "string") { throw new Error("Must be a string"); }
    this._forGeometryName = str;
  }
  _forGeometryName;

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
   * @type {Array2d.<Number|null>}
   */
  _order;

  get nRows() { return this._order.nRows; }
  get nCols() { return this._order.nCols; }

  constructor(key, forGeometryName, wiringName, order) {
    if (key !== PRIVATE_CONSTRUCTOR_KEY) {
      throw new Error("Ctor is private. Use newFromNative2dArray() instead.");
    }
    this._name = wiringName;
    this._forGeometryName = forGeometryName;
    this._order = order;
  }

  /**
   * Create a MatrixWiring from a native 2d array containing a wiring order.
   *
   * The array should be like a MatrixGeometry, with each element holding that LEDs wiring order --
   * starting from zero (earliest) and counting up, or `null` for LEDs that are not present.
   * @param {string} forGeometryName The name of the geometry that it applies to
   * @param {string} wiringName The name of this wiring
   * @param {Number[][]} arr
   * @returns {MatrixWiring}
   */
  static newFromNative2dArray(forGeometryName, wiringName, arr) {
    const order = Array2d.fromNativeArrays(arr, (value) => {
      return (value === null) || (Number.isSafeInteger(value) && value >= 0);
    });
    return new MatrixWiring(PRIVATE_CONSTRUCTOR_KEY, forGeometryName, wiringName, order);
  }

  /**
   * Check if the wiring is complete and valid for its geometry.
   * Must have one non-null index per LED that is present, starting at 0, skipping no numbers.
   * And no additional wiring beyond that.
   * @param {ProtogenDefinition} protogenDef
   * @returns {[boolean, String]} [isValid, explanation]. Explanation is only useful when not valid.
   */
  checkValidByOwnGeometryName(protogenDef) {
    const geometry = protogenDef.getNamedGeometryMaybe(this.forGeometryName);
    if (geometry === undefined) {
      return [false, `No such geometry named '${this.forGeometryName}'`];
    }
    return this.checkValidAgainstGeometryInstance(geometry);
  }

  /**
   * Check if the wiring is complete and valid for the given geometry.
   * Must have one non-null index per LED that is present, starting at 0, skipping no numbers.
   * And no additional wiring beyond that.
   * @param {MatrixGeometry} geometry
   * @returns {[boolean, String]} [isValid, explanation]. Explanation is only useful when not valid.
   */
  checkValidAgainstGeometryInstance(geometry) {
    if ((geometry.nRows !== this.nRows) || (geometry.nCols !== this.nCols)) {
      return [
        false,
        `geometry dimensions (${geometry.nRows} rows ${geometry.nCols} cols) don't match the ` +
        `wiring dimensions (${this.nRows} rows ${this.nCols} cols)`
      ];
    }

    let nPresent = 0;
    /**
     * LEDs that are present in `geometry` but have no associated wiring order.
     * @type {Array.<[rowIdx, colIdx]>}
     */
    const ledsWithoutWiring = [];
    /** The actual wiring indices that we have for the present LEDs. */
    const presentWiringIndices = [];
    /** The actual wiring indices (excluding null) that we have for the non-present LEDs. */
    const nonPresentWiringIndices = [];
    geometry.leds.forEach((isPresent, rowIdx, colIdx) => {
      const order = this._order.get(rowIdx, colIdx);
      if (isPresent) {
        nPresent += 1;
        presentWiringIndices.push(order);
        if (order === null) {
          ledsWithoutWiring.push([rowIdx, colIdx]);
        }
      } else {
        if (order !== null) {
          nonPresentWiringIndices.push(order);
        }
      }
    });

    /** The actual wiring indices that we have for the present LEDs, with no duplicates. */
    const uniquePresentWiringIndices = new Set(presentWiringIndices);

    /** Expected: one non-null index per LED that is present, starting at 0, skipping no numbers. */
    const expectedIndices = new Set();
    for (let i = 0; i < nPresent; i++) {
      expectedIndices.add(i);
    }

    const allLedsWired = (expectedIndices.intersection(uniquePresentWiringIndices).size === expectedIndices.size);
    if (allLedsWired) { console.assert(uniquePresentWiringIndices.size === presentWiringIndices.length); }
    const noExtras = nonPresentWiringIndices.length === 0;

    if (allLedsWired && noExtras) {
      return [true, "valid"];
    }

    const missing = expectedIndices.difference(uniquePresentWiringIndices);
    const extraPresent = uniquePresentWiringIndices.difference(expectedIndices);
    const extraNonPresent = nonPresentWiringIndices;
    const explanations = [];
    if (ledsWithoutWiring.length > 0) {
      const detail = [];
      for (const [rowIdx, colIdx] of ledsWithoutWiring) {
        detail.push(`(row ${rowIdx} col ${colIdx})`);
      }
      explanations.push(
        "These LEDs are missing a wiring order:\n" + detail.join(", ")
      );
    }
    if (missing.size !== 0) {
      explanations.push(
        "Expected these indices, but they're missing:\n" + [...missing]
      );
    }
    if (extraPresent.size !== 0) {
      explanations.push(
        "Got these unexpected indices:\n" + [...extra]
      );
    }
    if (extraNonPresent.size !== 0) {
      explanations.push(
        "Got these unexpected indices where LEDs are not present (something has gone very wrong!):\n" + [...extra]
      );
    }
    console.assert(explanations.length > 0);
    return [false, explanations.join("\n----------\n")];
  }
}
