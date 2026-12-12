import { useRef, useState, type RefObject } from 'react'
import { Arrow } from './Icons'

const screens = [
  {
    title: 'Local workspace',
    file: 'workspace',
    alt: 'AtlasML workspace with a locally imported dataset, its columns and a preview of the rows.',
  },
  {
    title: 'Dataset version',
    file: 'version',
    alt: 'Cleaning summary for a new dataset version, with the original data preserved.',
  },
  {
    title: 'Training run',
    file: 'training',
    alt: 'Completed local training run with the selected training policy and model performance.',
  },
  {
    title: 'Model review',
    file: 'model-review',
    alt: 'Classification model and evaluation metrics linked to the run that produced them.',
  },
  {
    title: 'Prediction',
    file: 'prediction',
    alt: 'Prediction workflow with a compatible input dataset and results from a local run.',
  },
]

export function AtlasGallery({ dialogRef }: { dialogRef?: RefObject<HTMLDialogElement | null> }) {
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const localDialog = useRef<HTMLDialogElement>(null)
  const dialog = dialogRef ?? localDialog
  const current = screens[index]
  const src = `${import.meta.env.BASE_URL}atlasml-${current.file}.webp`

  function step(direction: number) {
    setZoomed(false)
    setIndex(i => (i + direction + screens.length) % screens.length)
  }

  const controls = (
    <div className="gallery-bar">
      <span aria-live="polite" aria-atomic="true">
        0{index + 1} / 0{screens.length} <span>{current.title}</span>
      </span>
      <button aria-label="Previous screenshot" onClick={() => step(-1)}><Arrow direction="left" /></button>
      <button aria-label="Next screenshot" onClick={() => step(1)}><Arrow direction="right" /></button>
    </div>
  )

  return (
    <div className="gallery" role="group" aria-label="AtlasML desktop screenshots"
      onKeyDown={event => {
        if (zoomed) return
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
      }}
    >
      {!dialogRef && <>
        <button className="gallery-stage" aria-label={`Expand screenshot — ${current.title}`}
          aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          <img key={src} src={src} alt={current.alt} />
          <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="1.7" fill="none">
            <path d="M4 20 20 4M4 12v8h8M12 4h8v8" />
          </svg>
        </button>
        {controls}
      </>}
      <dialog className="lightbox" ref={dialog} aria-label="AtlasML screenshots"
        onClose={() => setZoomed(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}>
        <div className="lightbox-tools">
          <button aria-label={zoomed ? 'Zoom out' : 'Zoom in'} onClick={() => setZoomed(!zoomed)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="1.8">
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15l6 6M6 10h8" />
              {!zoomed && <path d="M10 6v8" />}
            </svg>
          </button>
          <button className="lightbox-close" aria-label="Close screenshot" onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 4l16 16M4 20 20 4" />
            </svg>
          </button>
        </div>
        <div className="lightbox-image" data-zoomed={zoomed} tabIndex={zoomed ? 0 : undefined}>
          <img src={src} alt={current.alt} />
        </div>
        {controls}
      </dialog>
    </div>
  )
}
