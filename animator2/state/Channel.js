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
  _configuration;
  _matrices;

  /**
   * @param {Configuration} configuration
   * @param {MatrixDefinition[]} matrices
   */
  constructor(configuration, matrices) {
    const configParsed = Configuration.parse(configuration);
    if (!Array.isArray(matrices)) { throw new Error("matrices param is not an array"); }
    if (!matrices.every((element) => element instanceof MatrixDefinition)) {
      throw new Error("One of the matrices[] elements is not a MatrixDefinition");
    }
    this._configuration = configParsed;
    this._matrices = matrices;
  }
}

export const Configuration = Enum("SERIAL", "PARALLEL");
