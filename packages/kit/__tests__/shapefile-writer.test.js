import { describe, expect, it } from "vite-plus/test"
import { writeShapefileToBlob } from "../src/shapefile/writer.js"

describe("writeShapefileToBlob", () => {
  it("exports all shapefile components in a ZIP blob", async () => {
    const blob = await writeShapefileToBlob({
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: { type: "Point", coordinates: [114, 26] },
          properties: { name: "Sample point" },
        },
      ],
    })
    expect(blob).toBeInstanceOf(Blob)
    const bytes = new Uint8Array(await blob.arrayBuffer())
    expect([...bytes.subarray(0, 4)]).toEqual([0x50, 0x4b, 0x03, 0x04])
    const archive = new TextDecoder().decode(bytes)
    for (const extension of ["shp", "shx", "dbf", "prj"]) {
      expect(archive).toContain(`POINT.${extension}`)
    }
  })
})
