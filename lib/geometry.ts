import { Matrix4, Vector3 } from "three"

// Z measures elevation above the switch plate. Project the local basis of the
// three-dimensional object into an orthographic SVG view, including key travel.
export function projectDeck(yaw: number, pitch: number) {
  const space = new Matrix4().makeRotationX(pitch).multiply(new Matrix4().makeRotationZ(yaw))
  const point = (x: number, y: number, z: number) => new Vector3(x, y, z).applyMatrix4(space)
  const i = point(1, 0, 0),
    j = point(0, 1, 0),
    k = point(0, 0, 1)
  const det = i.x * j.y - j.x * i.y
  const dx = (k.x * j.y - k.y * j.x) / det
  const dy = (k.y * i.x - k.x * i.y) / det
  const round = (x: number) => Number(x.toFixed(5))
  return {
    matrix: "matrix(" + [i.x, i.y, j.x, j.y, 378, 321].map(round).join(" ") + ")",
    lift: (height: number) => "translate(" + round(height * dx) + " " + round(height * dy) + ")",
    vector: (height: number) => [round(height * dx), round(height * dy)],
    point: (x: number, y: number, z: number) => {
      const v = point(x, y, z)
      return [round(v.x + 378), round(v.y + 321)]
    },
  }
}
export type Projection = ReturnType<typeof projectDeck>

// Tangent faces of a tapered, rounded extrusion. The camera is constrained
// to the front-left quadrant so the painter order stays deterministic.
export function bevel(
  w: number,
  h: number,
  r: number,
  topW: number,
  topH: number,
  topR: number,
  shift: number[],
) {
  const [sx, sy] = shift
  const x = -w / 2,
    y = h / 2,
    tx = -topW / 2 + sx,
    ty = topH / 2 + sy
  const back = -topH / 2 + sy
  const left = `M${x} ${-y + r} Q${x} ${-y} ${x + r} ${-y} L${tx + topR} ${back} Q${tx} ${back} ${tx} ${back + topR} L${tx} ${ty - topR} L${x} ${y - r}Z`
  const corner = `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} L${tx + topR} ${ty} Q${tx} ${ty} ${tx} ${ty - topR}Z`
  const front = `M${x + r} ${y} H${-x - r} Q${-x} ${y} ${-x} ${y - r} L${topW / 2 + sx} ${ty - topR} Q${topW / 2 + sx} ${ty} ${topW / 2 + sx - topR} ${ty} H${tx + topR} Z`
  return { left, corner, front }
}
