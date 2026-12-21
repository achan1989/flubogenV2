/**
 * LED matrix definitions for the default Protogen.
 */

import { MatrixGeometry } from "/state/matrix/Geometry.js"
import { MatrixWiring } from "/state/matrix/Wiring.js";
import { MatrixDefinition } from "/state/matrix/Definition.js";
import { Channel, Configuration as ChannelConfig } from "/state/Channel.js";


export function faceGeometry() {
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

export function faceWiring() {
  const ˑ = null;
  const order = [
    [302,303,304,305,306,307,308,309,310,311, ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ ,  0,  1,  2,  3,  4,  5,  6,  7,  8,  9],
    [301,300,299,298,297,296,295,294,293,292, ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , 19, 18, 17, 16, 15, 14, 13, 12, 11, 10],
    [282,283,284,285,286,287,288,289,290,291, ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , ˑ , 20, 21, 22, 23, 24, 25, 26, 27, 28, 29],
    [ 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30],
    [ 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99,100,101],
    [137,136,135,134,133,132,131,130,129,128,127,126,125,124,123,122,121,120,119,118,117,116,115,114,113,112,111,110,109,108,107,106,105,104,103,102],
    [138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173],
    [209,208,207,206,205,204,203,202,201,200,199,198,197,196,195,194,193,192,191,190,189,188,187,186,185,184,183,182,181,180,179,178,177,176,175,174],
    [210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245],
    [281,280,279,278,277,276,275,274,273,272,271,270,269,268,267,266,265,264,263,262,261,260,259,258,257,256,255,254,253,252,251,250,249,248,247,246],
  ];
  return MatrixWiring.newFromNative2dArray("face", "face", order);
}

export function faceMatrix() {
  return new MatrixDefinition("face", "face", "face");
}

export function faceChannel() {
  return new Channel("face", ChannelConfig.SERIAL, ["face"]);
}

export function smallLogoGeometry() {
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
  return MatrixGeometry.newFromNative2dArray(leds, "small logo");
}

export function smallLogoLeftWiring() {
  // Anti-clockwise winding when viewed from the outside.
  const ˑ = null;
  const order = [
    [ˑ,ˑ,ˑ,1,ˑ,ˑ,ˑ],
    [ˑ,2,ˑ,ˑ,ˑ,8,ˑ],
    [ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ],
    [3,ˑ,ˑ,0,ˑ,ˑ,7],
    [ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ],
    [ˑ,4,ˑ,ˑ,ˑ,6,ˑ],
    [ˑ,ˑ,ˑ,5,ˑ,ˑ,ˑ],
  ];
  return MatrixWiring.newFromNative2dArray("small logo", "left", order);
}

export function smallLogoRightWiring() {
  // Clockwise winding when viewed from the outside.
  const ˑ = null;
  const order = [
    [ˑ,ˑ,ˑ,1,ˑ,ˑ,ˑ],
    [ˑ,8,ˑ,ˑ,ˑ,2,ˑ],
    [ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ],
    [7,ˑ,ˑ,0,ˑ,ˑ,3],
    [ˑ,ˑ,ˑ,ˑ,ˑ,ˑ,ˑ],
    [ˑ,6,ˑ,ˑ,ˑ,4,ˑ],
    [ˑ,ˑ,ˑ,5,ˑ,ˑ,ˑ],
  ];
  return MatrixWiring.newFromNative2dArray("small logo", "right", order);
}

export function cheekLeftMatrix() {
  return new MatrixDefinition("left cheek", "small logo", "left");
}

export function cheekRightMatrix() {
  return new MatrixDefinition("right cheek", "small logo", "right");
}

export function cheeksChannel() {
  return new Channel("cheeks", ChannelConfig.PARALLEL, ["left cheek", "right cheek"]);
}

export function shoulderLeftMatrix() {
  return new MatrixDefinition("left shoulder", "small logo", "left");
}

export function shoulderRightMatrix() {
  return new MatrixDefinition("right shoulder", "small logo", "right");
}

export function shouldersChannel() {
  return new Channel("shoulders", ChannelConfig.PARALLEL, ["left shoulder", "right shoulder"]);
}

export function legGeometry() {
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
  return MatrixGeometry.newFromNative2dArray(leds, "leg");
}

export function legLeftWiring() {
  // Anti-clockwise winding when viewed from the outside.
  const ˑ = null;
  const order = [
    [ ˑ, ˑ, ˑ, ˑ,34, ˑ, ˑ, ˑ, ˑ, ˑ,33, ˑ, ˑ, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, 4, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ],
    [ ˑ, ˑ, 5, ˑ, ˑ, ˑ, ˑ, 3, ˑ, ˑ, ˑ, ˑ,29, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, 6, ˑ, ˑ, ˑ, 2, ˑ, ˑ, ˑ,30, ˑ, ˑ, ˑ],
    [35, ˑ, ˑ, ˑ, 7, ˑ, ˑ, 1, ˑ, ˑ,31, ˑ, ˑ, ˑ,40],
    [ ˑ, ˑ, ˑ, ˑ, ˑ, 8, ˑ, ˑ, ˑ,32, ˑ, ˑ, ˑ, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ],
    [ ˑ,12,11,10, 9, ˑ, ˑ, 0, ˑ, ˑ,25,26,27,28, ˑ],
    [ ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, ˑ, ˑ,16, ˑ, ˑ, ˑ,24, ˑ, ˑ, ˑ, ˑ, ˑ],
    [36, ˑ, ˑ, ˑ,15, ˑ, ˑ,17, ˑ, ˑ,23, ˑ, ˑ, ˑ,39],
    [ ˑ, ˑ, ˑ,14, ˑ, ˑ, ˑ,18, ˑ, ˑ, ˑ,22, ˑ, ˑ, ˑ],
    [ ˑ, ˑ,13, ˑ, ˑ, ˑ, ˑ,19, ˑ, ˑ, ˑ, ˑ,21, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ,20, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, ˑ,37, ˑ, ˑ, ˑ, ˑ, ˑ,38, ˑ, ˑ, ˑ, ˑ],
  ];
  return MatrixWiring.newFromNative2dArray("leg", "left", order);
}

export function legRightWiring() {
  // Clockwise winding when viewed from the outside.
  const ˑ = null;
  const order = [
    [ ˑ, ˑ, ˑ, ˑ,33, ˑ, ˑ, ˑ, ˑ, ˑ,34, ˑ, ˑ, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, 4, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ],
    [ ˑ, ˑ,29, ˑ, ˑ, ˑ, ˑ, 3, ˑ, ˑ, ˑ, ˑ, 5, ˑ, ˑ],
    [ ˑ, ˑ, ˑ,30, ˑ, ˑ, ˑ, 2, ˑ, ˑ, ˑ, 6, ˑ, ˑ, ˑ],
    [40, ˑ, ˑ, ˑ,31, ˑ, ˑ, 1, ˑ, ˑ, 7, ˑ, ˑ, ˑ,35],
    [ ˑ, ˑ, ˑ, ˑ, ˑ,32, ˑ, ˑ, ˑ, 8, ˑ, ˑ, ˑ, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ],
    [ ˑ,28,27,26,25, ˑ, ˑ, 0, ˑ, ˑ, 9,10,11,12, ˑ],
    [ ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, ˑ, ˑ,24, ˑ, ˑ, ˑ,16, ˑ, ˑ, ˑ, ˑ, ˑ],
    [39, ˑ, ˑ, ˑ,23, ˑ, ˑ,17, ˑ, ˑ,15, ˑ, ˑ, ˑ,36],
    [ ˑ, ˑ, ˑ,22, ˑ, ˑ, ˑ,18, ˑ, ˑ, ˑ,14, ˑ, ˑ, ˑ],
    [ ˑ, ˑ,21, ˑ, ˑ, ˑ, ˑ,19, ˑ, ˑ, ˑ, ˑ,13, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ,20, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ, ˑ],
    [ ˑ, ˑ, ˑ, ˑ,38, ˑ, ˑ, ˑ, ˑ, ˑ,37, ˑ, ˑ, ˑ, ˑ],
  ];
  return MatrixWiring.newFromNative2dArray("leg", "right", order);
}

export function legLeftMatrix() {
  return new MatrixDefinition("left leg", "leg", "left");
}

export function legRightMatrix() {
  return new MatrixDefinition("right leg", "leg", "right");
}

export function legsChannel() {
  return new Channel("legs", ChannelConfig.PARALLEL, ["left leg", "right leg"]);
}
