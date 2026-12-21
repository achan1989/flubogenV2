import { Channel } from "/state/Channel.js"
import * as DefaultProtogen from "/scripts/default_protogen.js";


/**
 * Defines the components of the Protogen.
 */
export class ProtogenDefinition {
  /**
   * The Protogen's LED matrix geometries, by name.
   * @type {Map.<string, MatrixGeometry>}
   */
  _matrixGeometries;

  /**
   * @type {MatrixWiring[]}
   */
  _matrixWirings;

  /**
   * The Protogen's LED matrices, by name.
   * @type {Map.<string, MatrixDefinition>}
   */
  _matrixDefs;

  /**
   * The Protogen's physical LED output channels.
   * @type {Channel[]}
   */
  _channels;

  /**
   * How many matrices there are.
   */
  get nMatrices() { return this.matrices.length; }

  getNamedGeometry(name) {
    const geom = this.getNamedGeometryMaybe(name);
    if (geom === undefined) { throw new Error(`no geometry named '${name}'`); }
    return geom;
  }

  getNamedGeometryMaybe(name) {
    return this._matrixGeometries.get(name);
  }

  getWiringForNamedMatrix(name) {
    const matrix = this.getNamedMatrix(name);
    const geomName = matrix.geometryName;
    const wiringName = matrix.wiringName;

    const candidates = this._matrixWirings.filter(
      (wiring) => (wiring.name === wiringName) && (wiring.forGeometryName === geomName)
    );
    if (candidates.length === 0) { throw new Error(`No such wiring named '${wiringName}' for geometry '${geomName}'`); }
    if (candidates.length > 1) { throw new Error(`Multiple definitions of wiring named '${wiringName}' for geometry '${geomName}'!`); }
    return candidates[0];
  }

  getNamedMatrix(name) {
    const matrix = this._matrixDefs.get(name);
    if (matrix === undefined) { throw new Error(`No such matrix named '${name}'`); }
    return matrix;
  }

  constructor() {
    this._matrixGeometries = new Map();
    this._matrixWirings = [];
    this._matrixDefs = new Map();
    this._channels = [];
  }


  /**
   * Create and return a definition for the default Protogen.
   */
  static defaultProtogen() {
    const proot = new ProtogenDefinition();

    for (const geom of
         [DefaultProtogen.faceGeometry(),
          DefaultProtogen.smallLogoGeometry(),
          DefaultProtogen.legGeometry()]) {
      console.assert(!proot._matrixGeometries.has(geom.name));
      proot._matrixGeometries.set(geom.name, geom);
    }

    for (const wiring of
         [DefaultProtogen.faceWiring(),
          DefaultProtogen.smallLogoLeftWiring(),
          DefaultProtogen.smallLogoRightWiring(),
          DefaultProtogen.legLeftWiring(),
          DefaultProtogen.legRightWiring()]) {
      const [isValid, explanation] = wiring.checkValidByOwnGeometryName(proot);
      console.assert(isValid, explanation);
      proot._matrixWirings.push(wiring);
    }

    for (const matrix of
         [DefaultProtogen.faceMatrix(),
          DefaultProtogen.cheekLeftMatrix(),
          DefaultProtogen.cheekRightMatrix(),
          DefaultProtogen.shoulderLeftMatrix(),
          DefaultProtogen.shoulderRightMatrix(),
          DefaultProtogen.legLeftMatrix(),
          DefaultProtogen.legRightMatrix()]) {
      console.assert(!proot._matrixDefs.has(matrix.name));
      proot._matrixDefs.set(matrix.name, matrix);
      matrix.resolve(proot);
      const [isValid, explanation] = matrix.checkValid();
      console.assert(isValid, explanation);
    }

    for (const channel of
         [DefaultProtogen.faceChannel(),
          DefaultProtogen.cheeksChannel(),
          DefaultProtogen.shouldersChannel(),
          DefaultProtogen.legsChannel()]) {
      proot._channels.push(channel);
      channel.resolve(proot);
    }

    return proot;
  }
}
