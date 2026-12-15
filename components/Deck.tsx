import { memo, type CSSProperties } from "react"
import { bevel, projectDeck, type Projection } from "../lib/geometry"
import { keyLayout, type Skill } from "../lib/skills"

export function SkillIcon({ skill, size = 38 }: { skill: Skill; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={skill.color} aria-hidden="true">
      {["J", "T", "F"].includes(skill.code) && (
        <rect
          x=".6"
          y=".6"
          width="22.8"
          height="22.8"
          rx={skill.code === "F" ? 12 : 0.8}
          fill={skill.code === "J" ? "#242422" : "white"}
        />
      )}
      {skill.code === "P" ? (
        <>
          <path
            d="M11.8 1C6.2 1 6.5 3.4 6.5 3.4V6H12v.8H4.9S1 6.3 1 12s3.4 5.3 3.4 5.3h1.3v-2.7s-.1-3.2 3.2-3.2h6.2s2.9 0 2.9-2.8V4.1S18.3 1 11.8 1Z"
            fill="#27649b"
          />
          <path
            transform="rotate(180 12 12)"
            d="M11.8 1C6.2 1 6.5 3.4 6.5 3.4V6H12v.8H4.9S1 6.3 1 12s3.4 5.3 3.4 5.3h1.3v-2.7s-.1-3.2 3.2-3.2h6.2s2.9 0 2.9-2.8V4.1S18.3 1 11.8 1Z"
            fill="#ffca39"
          />
          <circle cx="9.3" cy="3.9" r="1" fill="white" />
          <circle cx="14.7" cy="20.1" r="1" fill="white" />
        </>
      ) : (
        <path d={skill.icon} />
      )}
    </svg>
  )
}

function Gradient({
  id,
  colors,
  horizontal = false,
}: {
  id: string
  colors: string[]
  horizontal?: boolean
}) {
  return (
    <linearGradient id={id} x1="0" x2={horizontal ? "1" : "0"} y1="0" y2={horizontal ? "0" : "1"}>
      {colors.map((c, i) => (
        <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />
      ))}
    </linearGradient>
  )
}
function Finishes() {
  return (
    <defs>
      <Gradient id="rim" colors={["#fffefa", "#ebe9e2", "#c8c6bf", "#fffdf9"]} horizontal />
      <Gradient id="case" colors={["#efede7", "#d9d6cf", "#e8e6e1"]} />
      <Gradient id="case-side" colors={["#adaaa4", "#c1c0ba", "#aaa7a0", "#aaa9a3", "#8f8e86"]} />
      <Gradient id="case-front" colors={["#898985", "#858581", "#a9a8a2", "#868580"]} horizontal />
      <Gradient id="case-joint" colors={["#999892", "#aaa9a4", "#86857e"]} horizontal />
      <Gradient id="ivory-top" colors={["#f4f3ef", "#f9f8f4", "#fffefa"]} />
      <Gradient id="ivory-side" colors={["#ebeae4", "#b0aea7", "#949389", "#b1b0a9"]} />
      <Gradient id="ivory-front" colors={["#dddcd3", "#c3c2ba", "#9b9a93"]} />
      <Gradient id="ivory-joint" colors={["#a7a59b", "#d1cfc6", "#c2c0ba"]} horizontal />
      <Gradient id="red-top" colors={["#ef3a22", "#fa432b", "#ff6344"]} />
      <Gradient id="red-side" colors={["#d62513", "#a4180c", "#860e07"]} />
      <Gradient id="red-front" colors={["#f84325", "#ca2011", "#ac1604"]} />
      <Gradient id="red-joint" colors={["#b92110", "#ff4d2c", "#d52617"]} horizontal />
      <Gradient
        id="dial"
        colors={["#1d1d1c", "#84837d", "#363532", "#121210", "#323231", "#070706"]}
        horizontal
      />
      <Gradient id="dial-top" colors={["#504f4e", "#262525", "#121211"]} />
      <Gradient id="jack" colors={["#121212", "#51514e", "#0c0c0c"]} horizontal />
      <radialGradient id="led">
        <stop stopColor="#ffce87" />
        <stop offset=".45" stopColor="#f53014" />
        <stop offset="1" stopColor="#af1b0a" />
      </radialGradient>
      <filter id="blur" x="-60%" y="-70%" width="235%" height="280%">
        <feGaussianBlur stdDeviation="28" />
      </filter>
      <filter id="contact" x="-55%" y="-70%" width="215%" height="250%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
      <filter id="small" x="-30%" y="-40%" width="165%" height="200%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
      <pattern id="grain" width="133" height="137" patternUnits="userSpaceOnUse">
        <filter id="texture">
          <feTurbulence baseFrequency=".82" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="133" height="137" filter="url(#texture)" opacity=".11" />
      </pattern>
    </defs>
  )
}
function Sides({ faces, material }: { faces: ReturnType<typeof bevel>; material: string }) {
  return (
    <g strokeWidth="1.45" strokeLinejoin="round">
      {(["left", "corner", "front"] as const).map((key, i) => {
        const paint = `url(#${material}-${["side", "joint", "front"][i]})`
        return <path key={key} d={faces[key]} fill={paint} stroke={paint} />
      })}
    </g>
  )
}
const Base = memo(function Base({ p }: { p: Projection }) {
  const w = 574,
    h = 382
  const cord = p.point(-78, -191, -18)
  const cordPath = `M ${cord[0]} ${cord[1]} c -29 -54 -11 -96 34 -111 C 424 21 482 87 567 36 S 707 -25 810 -30 L 2200 -105`
  return (
    <>
      <g transform={p.matrix}>
        <g transform={p.lift(-85)}>
          <rect
            x="-286"
            y="-182"
            width="577"
            height="390"
            rx="52"
            fill="#231b11"
            opacity=".30"
            filter="url(#blur)"
          />
        </g>
        <g transform={p.lift(-59)}>
          <rect
            x="-278"
            y="-179"
            width="561"
            height="367"
            rx="34"
            fill="#292421"
            opacity=".45"
            filter="url(#contact)"
          />
        </g>
      </g>
      <g className="cord" fill="none" strokeLinecap="round">
        <path
          d={cordPath}
          stroke="#271407"
          strokeWidth="21"
          opacity=".16"
          transform="translate(3 12)"
          filter="url(#contact)"
        />
        <path d={cordPath} stroke="#a32417" strokeWidth="16" />
        <path d={cordPath} stroke="#ef3c25" strokeWidth="13" transform="translate(0 -1.5)" />
        <path d={cordPath} stroke="#ff7758" strokeWidth="5" transform="translate(0 -4)" />
        <path
          d={cordPath}
          stroke="#470d07"
          strokeWidth="14"
          strokeDasharray=".65 3.8"
          strokeLinecap="butt"
          opacity=".22"
        />
      </g>
      <g transform={p.matrix}>
        <g transform={p.lift(-18)}>
          <rect x="-94" y="-239" width="32" height="57" fill="url(#jack)" rx="8" />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x="-90"
              y={-257 + i * 5}
              width="24"
              height="6"
              fill="url(#jack)"
              stroke="#141414"
              rx="3"
            />
          ))}
        </g>
        <g transform={p.lift(-51)}>
          <rect
            x={-w / 2}
            y={-h / 2}
            width={w}
            height={h}
            rx="31"
            fill="#66645f"
            stroke="#777570"
            strokeWidth="1.5"
          />
          <Sides faces={bevel(w, h, 30, w, h, 30, p.vector(51))} material="case" />
        </g>
        <g transform={p.lift(-42)}>
          <path
            d="M-287 -162 V161 Q-287 191 -257 191 H257 Q287 191 287 161"
            stroke="#45443f"
            strokeWidth="2.6"
            opacity=".8"
            fill="none"
          />
        </g>
        <rect
          x="-287"
          y="-191"
          width="574"
          height="382"
          rx="31"
          fill="url(#rim)"
          stroke="#aca9a3"
          strokeWidth="2"
        />
        <rect
          x="-282"
          y="-186"
          width="564"
          height="372"
          rx="27"
          fill="url(#case)"
          stroke="#fffffd"
          strokeWidth="1.7"
        />
        <rect x="-282" y="-186" width="564" height="372" rx="27" fill="url(#grain)" />
        <rect
          x="-268"
          y="-142"
          width="536"
          height="316"
          rx="15"
          fill="#232322"
          stroke="#b9b5ac"
          strokeWidth="4"
        />
        <rect
          x="-265"
          y="-139"
          width="530"
          height="310"
          rx="13"
          fill="#191916"
          stroke="#474642"
          strokeWidth="2"
        />
        <g transform="translate(-249 -165)">
          <circle r="6.5" fill="#9a958b" />
          <circle r="5" fill="url(#led)" />
          <circle r="8" filter="url(#small)" fill="#ff2400" opacity=".25" />
          <text
            x="19"
            y="5"
            fontSize="14"
            fontWeight="750"
            letterSpacing="2.4"
            fill="#494945"
            fontFamily="monospace"
          >
            PD / 01
          </text>
        </g>
        <g stroke="#8a8882" strokeWidth="2.4" strokeLinecap="round">
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} d={`M${98 + i * 6} -171 l-4 12`} />
          ))}
        </g>
        {[-265, 265].map((x) => (
          <g key={x} transform={`translate(${x} -167)`}>
            <circle r="4" fill="#afaea7" />
            <path d="m-2 2 4-4" stroke="#686762" strokeWidth="1.4" />
          </g>
        ))}
      </g>
    </>
  )
})

export function Deck({
  yaw,
  pitch,
  active,
  onKey,
  onHover,
  sound,
  toggle,
}: {
  yaw: number
  pitch: number
  active: number
  onKey: (i: number) => void
  onHover: (i: number) => void
  sound: boolean
  toggle: () => void
}) {
  const p = projectDeck(yaw, pitch)
  const cap = bevel(99, 96, 12, 85, 81, 13, p.vector(38))
  const travel = p.vector(-18)
  const raised = p.vector(6)
  const style = {
    "--down": `translate(${travel[0]}px,${travel[1]}px)`,
    "--over": `translate(${raised[0]}px,${raised[1]}px)`,
  } as CSSProperties
  return (
    <svg
      viewBox="0 0 756 616"
      className="deck"
      role="group"
      aria-label="Interactive 3D keyboard. Select a technology to see a project. Escape resets the keyboard and Return opens the tech stack."
      style={style}
    >
      <Finishes />
      <Base p={p} />
      <g transform={p.matrix}>
        <g
          role="button"
          className="dial"
          tabIndex={0}
          aria-pressed={sound}
          aria-label="Key sounds"
          onClick={toggle}
          onKeyDown={(e) => {
            if (["Enter", " "].includes(e.key)) {
              e.preventDefault()
              toggle()
            }
          }}
          transform="translate(230 -164)"
        >
          <circle r="25" fill="#7a756e" filter="url(#small)" />
          <path
            d={`M -23 0 v -9 l ${p.vector(12)[0]} -9 h46 l ${-p.vector(12)[0]} 18 A23 23 0 0 1 -23 0Z`}
            fill="url(#dial)"
          />
          <g transform={p.lift(18)}>
            <circle r="23" fill="url(#dial-top)" stroke="#242422" />
            <circle r="20" fill="none" stroke="#737270" strokeWidth="1.2" />
            <path
              d="M 0 -12 v-8"
              stroke="#ff604a"
              strokeWidth="3.7"
              strokeLinecap="round"
              transform={sound ? "rotate(62)" : "rotate(-64)"}
            />
          </g>
        </g>
        {[4, 3, 2, 1, 0, 9, 8, 7, 6, 5, 14, 13, 12, 11, 10].map((i) => {
          const skill = keyLayout[i],
            m = skill ? "ivory" : "red"
          const x = ((i % 5) - 2) * 105,
            y = (Math.floor(i / 5) - 1) * 102 + 16
          return (
            <g
              key={i}
              className={"cap" + (active === i ? " down" : "")}
              data-key={i}
              role="button"
              tabIndex={0}
              aria-label={skill ? skill.name : i === 0 ? "Reset keyboard" : "Open tech stack"}
              transform={`translate(${x} ${y})`}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") onHover(i)
              }}
              onPointerLeave={() => onHover(-1)}
              onFocus={() => onHover(i)}
              onBlur={() => onHover(-1)}
              onClick={() => onKey(i)}
              onKeyDown={(e) => {
                if (["Enter", " "].includes(e.key)) {
                  e.preventDefault()
                  onKey(i)
                }
              }}
            >
              <g className="switch">
                <rect
                  x="-49.5"
                  y="-48"
                  width="99"
                  height="96"
                  rx="12"
                  fill={skill ? "#89887e" : "#a51707"}
                />
                <Sides faces={cap} material={m} />
                <g transform={p.lift(38)}>
                  <rect
                    x="-43.5"
                    y="-41.5"
                    width="87"
                    height="83"
                    rx="13.7"
                    fill={skill ? "#d4d3cb" : "#e13921"}
                  />
                  <rect
                    x="-42"
                    y="-40.5"
                    width="84"
                    height="80"
                    rx="12.8"
                    fill={`url(#${m}-top)`}
                    stroke={skill ? "#fffffe" : "#ff7664"}
                    strokeWidth="2"
                  />
                  <rect
                    x="-42"
                    y="-40"
                    width="84"
                    height="80"
                    rx="13"
                    fill="url(#grain)"
                    opacity=".48"
                  />
                  {skill ? (
                    <g transform="translate(-21 -21)">
                      <SkillIcon skill={skill} size={42} />
                    </g>
                  ) : i === 0 ? (
                    <text y="8" fill="white" fontSize="25" fontWeight="660" textAnchor="middle">
                      esc
                    </text>
                  ) : (
                    <path
                      d="M18 -13V5H-16M-5 -6 -17 5 -5 16"
                      stroke="#fff"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  )}
                  <rect
                    className="outline"
                    x="-42"
                    y="-40"
                    width="84"
                    height="80"
                    rx="13"
                    fill="none"
                    stroke="#161617"
                    strokeWidth="3.2"
                  />
                </g>
              </g>
            </g>
          )
        })}
      </g>
    </svg>
  )
}
