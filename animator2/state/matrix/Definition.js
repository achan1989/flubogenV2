import { MatrixGeometry } from "/state/matrix/Geometry.js";
import { MatrixWiring } from "/state/matrix/Wiring.js";


/**
 * Defines an LED matrix -- a combination of a geometry (layout) and its wiring.
 */
export class MatrixDefinition {
  _geometry;
  _wiring;

  constructor(geometry, wiring) {
    if (!geometry instanceof MatrixGeometry) { throw new Error("geometry param is not a MatrixGeometry"); }
    if (!wiring instanceof MatrixWiring) { throw new Error("wiring param is not a MatrixWiring"); }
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
    return this._wiring.checkValid(this._geometry);
  }
}
