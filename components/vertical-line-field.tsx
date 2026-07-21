import { Fragment, type CSSProperties } from "react"

const lines = [
  [1.5, 34, 14, -4, .5],
  [98.5, 42, 18, -12, .5],
]

export function VerticalLineField() {
  return (
    <div className="vertical-line-field" aria-hidden="true">
      {lines.map(([left, height, duration, delay, opacity]) => {
        const position = { "--line-left": `${left}%` } as CSSProperties

        return (
          <Fragment key={left}>
            <span className="vertical-line-rail" style={position} />
            <span
              className="vertical-line"
              style={{
                ...position,
                "--line-height": `${height}vh`,
                "--line-duration": `${duration}s`,
                "--line-delay": `${delay}s`,
                "--line-opacity": opacity,
              } as CSSProperties}
            />
          </Fragment>
        )
      })}
    </div>
  )
}
