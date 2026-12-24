import { Fragment } from 'react'

/** Splits a heading into masked words. Motion.tsx groups them into whatever
    lines the browser wrapped them to, then reveals line by line. */
export default function Lines({ text }: { text: string }) {
  return (
    <span data-lines>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="word"><span>{word}</span></span>
        </Fragment>
      ))}
    </span>
  )
}
