/**
 * LED matrix definitions for the default Protogen.
 */

import { MatrixGeometry } from "/state/matrix/Geometry.js"


export function defaultFace() {
  const O = true;
  const ˑ = false;
  const leds = [
    [O,O,O,O,O,O,O,O,O,O,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,O,O,O,O,O,O,O,O,O,O],
    [O,O,O,O,O,O,O,O,O,O,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,O,O,O,O,O,O,O,O,O,O],
    [O,O,O,O,O,O,O,O,O,O,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,O,O,O,O,O,O,O,O,O,O],
    [O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O],
    [O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O],
    [O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O],
    [O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O],
    [O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O],
    [O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O],
    [O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O,O],
  ];
  return MatrixGeometry.newFromNative2dArray(leds, "face");
}

function smallLogoLeds() {
  const O = true;
  const ˑ = false;
  const leds = [
    [ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ],
    [ˑ,O,ˑ,ˑ,ˑ,O,ˑ],
    [ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ],
    [O,ˑ,ˑ,O,ˑ,ˑ,O],
    [ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ],
    [ˑ,O,ˑ,ˑ,ˑ,O,ˑ],
    [ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ],
  ];
  return leds;
}

export function defaultCheeks() {
  return MatrixGeometry.newFromNative2dArray(smallLogoLeds(), "cheeks");
}

export function defaultShoulders() {
  return MatrixGeometry.newFromNative2dArray(smallLogoLeds(), "shoulders");
}

export function defaultLegs() {
  const O = true;
  const ˑ = false;
  const leds = [
    [ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ],
    [ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ],
    [ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ],
    [ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ],
    [O,ˑ,ˑ,ˑ,O,ˑ,ˑ,O,ˑ,ˑ,O,ˑ,ˑ,ˑ,O],
    [ˑ,ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ,ˑ],
    [ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ],
    [ˑ,O,O,O,O,ˑ,ˑ,O,ˑ,ˑ,O,O,O,O,ˑ],
    [ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ],
    [ˑ,ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ,ˑ],
    [O,ˑ,ˑ,ˑ,O,ˑ,ˑ,O,ˑ,ˑ,O,ˑ,ˑ,ˑ,O],
    [ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ],
    [ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ],
    [ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ],
    [ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ,ˑ,O,ˑ,ˑ,ˑ,ˑ],
  ];
  return MatrixGeometry.newFromNative2dArray(leds, "legs");
}
