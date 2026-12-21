import { MatrixGeometry } from "/state/matrix/Geometry.js"
import * as DefaultMatrices from "/scripts/default_protogen.js";


/**
 * Defines the components of the Protogen.
 */
export class ProtogenDefinition {
  /**
   * The Protogen's LED matrices.
   * @type {MatrixGeometry[]}
   */
  matrices = [];

  /**
   * How many matrices there are.
   */
  get nMatrices() { return this.matrices.length; }


  /**
   * Create and return a definition for the default Protogen.
   */
  static defaultProtogen() {
    const proot = new ProtogenDefinition();
    proot.matrices.push(DefaultMatrices.faceGeometry());
    proot.matrices.push(DefaultMatrices.cheeksGeometry());
    proot.matrices.push(DefaultMatrices.shouldersGeometry());
    proot.matrices.push(DefaultMatrices.legsGeometry());
    return proot;
  }
}
