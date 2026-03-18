export function cmToIn(cm: number): number {
  return Math.round((cm / 2.54) * 10) / 10
}

export function inToCm(inches: number): number {
  return Math.round(inches * 2.54 * 10) / 10
}

export function feetInchesToCm(feet: number, inches: number): number {
  return Math.round((feet * 30.48 + inches * 2.54) * 10) / 10
}

export function kgToLbs(kg: number): number {
  return Math.round(kg * 2.2046)
}

export function lbsToKg(lbs: number): number {
  return Math.round((lbs / 2.2046) * 10) / 10
}
