import { Enum } from "/scripts/Enum.js";
import { MatrixDefinition } from "/state/matrix/Definition.js";


/**
 * One of the microcontroller's LED output channels; a pin that drives the LEDs' data chain.
 *
 * A channel could be connected to any number of LEDs in all sorts of ways. To make the complexity
 * manageable we restrict this as follows:
 *   * Define one or more LED matrices. A matrix consists of an LED geometry (the spatial
 *     layout/pattern) and a wiring (the order in which the LEDs are connected). Within a matrix
 *     the wiring is limited to one serial chain of LEDs -- no parallelism, branching, etc.
 *   * A matrix has one data signal input which travels through its LED chain and optionally exits
 *     the matrix.
 *   * A channel can drive one or more matrices, but limited to two configurations:
 *       * SERIAL: one or more matrices, daisy-chained together serially. The matrices are allowed
 *         to have different geometries and wirings.
 *       * PARALLEL: one or more matrices, each wired directly to the microcontroller pin.
 *         The matrices must all have the same geometry, though they can have different wirings.
 */
export class Channel {
  /**
   * Friendly name to refer to this channel in the editor.
   * @returns {String}
   */
  get name() { return this._name; }
  set name(str) {
    if (typeof str !== "string") { throw new Error("Must be a string"); }
    this._name = str;
  }
  _name;

  get configuration() { return this._configuration; }
  /** @type {Configuration} */
  _configuration;

  /** @type {string[]} */
  _matrixNames;

  /** @type {MatrixDefinition[]} Only valid after resolve() */
  _matrixDefs;

  /**
   * @param {string} name
   * @param {Configuration} configuration
   * @param {string[]} matrixNames
   */
  constructor(name, configuration, matrixNames) {
    const configParsed = Configuration.parse(configuration);
    if (!Array.isArray(matrixNames)) { throw new Error("matrixNames param is not an array"); }
    if (!matrixNames.every((element) => typeof element === "string")) {
      throw new Error("One of the matrixNames[] elements is not a string");
    }
    this.name = name;
    this._configuration = configParsed;
    this._matrixNames = matrixNames;
    this._matrixDefs = [];
  }

  resolve(protogenDef) {
    for (const name of this._matrixNames) {
      this._matrixDefs.push(protogenDef.getNamedMatrix(name));
    }
    if (this.configuration === Configuration.PARALLEL) {
      const [isValid, explanation] = Channel.checkValidParallelConfig(this._matrixDefs);
      if (!isValid) {
        throw new Error("Invalid parallel configuration: " + explanation);
      }
    }
  }

  /**
   * Check if the given matrix definitions are valid for a parallel channel configuration.
   * The matrices must all have the same geometry.
   * @param {MatrixDefinition[]} matrices
   * @returns {[boolean, String]} [isValid, explanation]. Explanation is only useful when not valid.
   */
  static checkValidParallelConfig(matrices) {
    if (!Array.isArray(matrices)) { throw new Error("matrices param is not an array"); }
    if (!matrices.every((element) => element instanceof MatrixDefinition)) {
      throw new Error("One of the matrices[] elements is not a MatrixDefinition");
    }
    if (matrices.length === 1) return [true, "valid"];
    const reference = matrices[0];
    if (!matrices.every((def) => def.matchesOtherGeometry(reference))) {
      return [false, "Not all matrices[] elements have the same geometry"];
    }
    return [true, "valid"];
  }

  getChannelLabel() {
    return `channel '${this.name}'`;
  }
}

export const Configuration = Enum("SERIAL", "PARALLEL");
