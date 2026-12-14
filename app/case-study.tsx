"use client";

import { useId, useRef, type ReactNode } from "react";

type CaseStudyProps = {
  name: string;
  title: string;
  children: ReactNode;
};

export default function CaseStudy({ name, title, children }: CaseStudyProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  return (
    <>
      <h3>
        <button
          className="project-button"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          {name}
        </button>
      </h3>
      <dialog
        ref={dialog}
        aria-labelledby={headingId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="dialog-inner">
          <div className="dialog-top">
            <span className="mono accent">Technical case study</span>
            <button
              className="close"
              aria-label="Close case study"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </div>
          <h2 id={headingId}>{title}</h2>
          {children}
        </div>
      </dialog>
    </>
  );
}
