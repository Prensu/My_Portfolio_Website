import { Check, FileCode2, AudioLines, FileText, Quote } from "lucide-react"

export function Artwork({ id }: { id: string }) {
  return (
    <div className={"art " + id} aria-hidden="true">
      {id === "yatriko" && (
        <>
          <svg className="summit" viewBox="0 0 660 350" preserveAspectRatio="xMidYMax slice">
            <circle cx="452" cy="97" r="64" fill="#ffdf8c" />
            <path
              fill="#85afa0"
              d="M0 200 90 115 146 170 306 20 386 116 428 74 530 180 596 151 660 206V350H0Z"
            />
            <path fill="#e1f4df" d="m306 20-94 88 65-28 12 15 21-44 28 39 30 4Z" />
            <path fill="#487c70" d="m0 130 146 102 104-82 128 86 160-127 137 114v128H0Z" />
            <path fill="#1d5447" d="M0 170 194 270 399 203 526 224 660 151V351H0Z" />
            <path fill="#123e38" d="M0 216 180 300 283 271 390 307 660 226V351H0Z" />
            {Array.from({ length: 34 }, (_, i) => (
              <path
                key={i}
                d="M-13 0 0-58 13 0Z"
                fill="#123e38"
                transform={`translate(${i * 21} ${Math.round(246 + 58 * Math.sin(i / 10))}) scale(${1 + ((i * 7) % 4) / 4})`}
              />
            ))}
          </svg>
          <strong>
            YATRIKO <small>GEARS</small>
          </strong>
        </>
      )}
      {id === "review" && (
        <div className="editor">
          <p>
            <FileCode2 size={16} /> review.py
          </p>
          <div>
            <em>01</em> <i>def</i> review(diff):
          </div>
          <div>
            <em>02</em>　 checks = scan(diff)
          </div>
          <div>
            <em>03</em>　 <i>return</i> verdict(checks)
          </div>
          <b>
            <Check size={16} />
            Approved
          </b>
        </div>
      )}
      {id === "audio" && (
        <>
          <div className="waves">
            {Array.from({ length: 86 }, (_, i) => (
              <i
                key={i}
                style={{
                  height: Math.round(8 + Math.abs(Math.sin(i / 5) * Math.cos(i * 3.31)) * 73) + "%",
                }}
              />
            ))}
          </div>
          <div className="audio-symbol">
            <AudioLines />
          </div>
        </>
      )}
      {id === "digits" && (
        <div className="digit">
          <svg viewBox="0 0 170 160">
            <path
              d="M36 35Q92 39 130 22Q76 90 60 139M51 84L113 76"
              stroke="white"
              fill="none"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div>
            Prediction<b>7</b>
          </div>
        </div>
      )}
      {id === "docchat" && (
        <div className="documents">
          <FileText />
          <div>
            <Quote />
            <b>DocChat</b>
          </div>
        </div>
      )}
      {id === "blazibyte" && (
        <div className="agency">
          <svg viewBox="0 0 84 84">
            <path fill="currentColor" d="M42 0h20L45 31h27L17 84l14-37H9Z" />
          </svg>
          Blazibyte
        </div>
      )}
    </div>
  )
}
