import type { EasyEdaDelimitedRecord } from "../delimited-record"

export interface EasyEdaPoint {
  x: number
  y: number
}

export function parsePoints(value: string | undefined): EasyEdaPoint[] {
  const trimmed = value?.trim()
  if (!trimmed) return []
  const tokens = trimmed.split(/[ ,]+/)
  if (tokens.length % 2 !== 0 || tokens.some((token) => token.length === 0)) {
    return []
  }
  const numbers = tokens.map(Number)

  if (numbers.some((num) => !Number.isFinite(num))) return []

  const points: EasyEdaPoint[] = []
  for (let index = 0; index < numbers.length; index += 2) {
    const x = numbers[index]
    const y = numbers[index + 1]
    if (x === undefined || y === undefined) break
    points.push({ x, y })
  }
  return points
}

export function serializePoints(points: readonly EasyEdaPoint[]): string {
  return points.map(({ x, y }) => `${x} ${y}`).join(" ")
}

export function shapeId(record: EasyEdaDelimitedRecord): string | undefined {
  const primaryFields: string[] = []
  for (const field of record.fields) {
    const subrecordIndex = field.indexOf("^^")
    if (subrecordIndex !== -1) {
      primaryFields.push(field.slice(0, subrecordIndex))
      break
    }
    primaryFields.push(field)
  }

  for (let index = primaryFields.length - 1; index >= 0; index -= 1) {
    const candidate = primaryFields[index]?.trim()
    if (candidate && /^gge[A-Za-z0-9_-]+$/.test(candidate)) {
      return candidate
    }
  }
  return undefined
}
