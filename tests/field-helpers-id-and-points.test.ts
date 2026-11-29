import { expect, test } from "bun:test"
import { EasyEdaShape } from "../lib"
import { parsePoints, shapeId } from "../lib/entities/field-helpers"

test("shapeId reads primary record gId before ^^ subrecords and ignores English words containing gge", () => {
  const netFlag = EasyEdaShape.parse(
    "F~part_netLabel_gnD~230~190~0~gge74^^230~190^^GND~#000000~221~214~0~start~1~Times New Roman~9pt~0^^PL~229 206 231 206~#000000~1~0~none~gge81",
  )
  expect(shapeId(netFlag)).toBe("gge74")

  const idlessText = EasyEdaShape.parse(
    "T~L~0~0~0~#000000~~9pt~~~~comment~debugger~1~start~",
  )
  expect(shapeId(idlessText)).toBeUndefined()
})

test("parsePoints rejects dangling comma delimiters and non-finite coordinates", () => {
  expect(parsePoints("10, ")).toEqual([])
  expect(parsePoints(",20")).toEqual([])
  expect(parsePoints("10 Infinity")).toEqual([])
  expect(parsePoints("10 20 30, 40")).toEqual([
    { x: 10, y: 20 },
    { x: 30, y: 40 },
  ])
})
