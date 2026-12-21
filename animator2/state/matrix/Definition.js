import { MatrixGeometry } from "/state/matrix/Geometry.js";
import { MatrixWiring } from "/state/matrix/Wiring.js";


/**
 * Defines an LED matrix -- a combination of a geometry (layout) and its wiring.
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
   * The name of the geometry that this uses.
   * @returns {String}
   */
  get geometryName() { return this._geometryName; }
  set geometryName(str) {
    if (typeof str !== "string") { throw new Error("Must be a string"); }
    this._geometryName = str;
  }
  _geometryName;

  /**
   * The name of the wiring that this uses.
   * @returns {String}
   */
  get wiringName() { return this._wiringName; }
  set wiringName(str) {
    if (typeof str !== "string") { throw new Error("Must be a string"); }
    this._wiringName = str;
  }
  _wiringName;

  /** @type {MatrixGeometry} Only valid after resolve() */
  _geometry;
  /** @type {MatrixWiring} Only valid after resolve() */
  _wiring;

  /**
   * Does this matrix's geometry match another's?
   * @param {MatrixDefinition} other
   * @returns {boolean}
   */
  matchesOtherGeometry(other) {
    if (!other instanceof MatrixDefinition) { throw new Error("other param is not a MatrixDefinition"); }
    return this._geometry.isEqual(other._geometry);
  }

  constructor(name, geometryName, wiringName) {
    this._name = name;
    this._geometryName = geometryName;
    this._wiringName = wiringName;

    this._geometry = null;
    this._wiring = null;
  }

  resolve(protogenDef) {
    const geometry = protogenDef.getNamedGeometry(this.geometryName);
    const wiring = protogenDef.getWiringForNamedMatrix(this.name);
    this._geometry = geometry;
    this._wiring = wiring;
  }

  /**
   * Check if the wiring is complete and valid for our geometry.
   * Must have one non-null index per LED that is present, starting at 0, skipping no numbers.
   * And no additional wiring beyond that.
   * @returns {[boolean, String]} [isValid, explanation]. Explanation is only useful when not valid.
   */
  checkValid() {
    return this._wiring.checkValidAgainstGeometryInstance(this._geometry);
  }
}
