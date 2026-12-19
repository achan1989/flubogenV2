/**
 * LED matrix definitions for the default Protogen.
 */

import { MatrixDefinition } from "/state/matrix/MatrixDefinition.js"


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
  return new MatrixDefinition({
    name: "face",
    leds: leds,
  });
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
  return new MatrixDefinition({
    name: "cheeks",
    leds: smallLogoLeds(),
  });
}

export function defaultShoulders() {
  return new MatrixDefinition({
    name: "shoulders",
    leds: smallLogoLeds(),
  });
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
  return new MatrixDefinition({
    name: "legs",
    leds: leds,
  });
}
