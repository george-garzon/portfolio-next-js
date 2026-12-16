"use client";

import { type ReactNode, useState } from "react";
import { Button, Icon } from "./primitives";

export function DemoFrame({ caption, controls, corner, replay = false, height = 280, fill = false, stageClassName = "", className = "", children }: {
  caption?: ReactNode; controls?: ReactNode; corner?: ReactNode; replay?: boolean; height?: number; fill?: boolean; stageClassName?: string; className?: string; children: ReactNode;
}) {
  const [run, setRun] = useState(0);
  return <figure className={`demo-frame pf-demo ${className}`}>
    <div className="pf-demo-card">
      <div className={`demo-stage pf-demo-stage ${fill ? "pf-demo-fill" : ""} ${stageClassName}`} style={{ minHeight: height }}>
        {(replay || corner) && <div className="pf-demo-corner">{corner}{replay && <Button variant="ghost" size="icon" aria-label="Replay" onClick={() => setRun(n => n + 1)}><Icon name="IconArrowRotateCounterClockwise" /></Button>}</div>}
        <div key={run} className="contents">{children}</div>
      </div>
      {controls && <div className="pf-demo-controls">{controls}</div>}
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

export function ByPointer({ mouse, touch }: { mouse: ReactNode; touch: ReactNode }) {
  return <><span className="touch:hidden">{mouse}</span><span className="hidden touch:inline">{touch}</span></>;
}

export function Segmented<T extends string>({ label, value, options, onChange, hideLabel = false }: {
  label: string; value: T; options: { value: T; label: string }[]; onChange: (value: T) => void; hideLabel?: boolean;
}) {
  return <div className="pf-segmented" role="group" aria-label={label}>
    {!hideLabel && <span>{label}</span>}
    {options.map(option => <button key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>{option.label}</button>)}
  </div>;
}
