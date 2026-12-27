'use client'

import { useRef, useState } from 'react'

const VIDEO_ID = 'Zz4f9C3uakE'

// The player is only loaded while the window is open, so closing it also stops the sound.
export default function PromptfyVideo() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  const show = () => {
    dialog.current?.showModal()
    setOpen(true)
  }
  const close = () => dialog.current?.close()

  return (
    <>
      <button className="btn watch" type="button" aria-haspopup="dialog" onClick={show}>
        <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
          <path d="M0 0v16l14-8z" fill="currentColor" />
        </svg>
        Watch the intro
      </button>
      <dialog
        ref={dialog}
        className="video"
        aria-labelledby="promptfy-video-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // the content fills the dialog, so a click on the dialog itself is a click outside it
          if (event.target === event.currentTarget) close()
        }}
      >
        <div className="inner">
          <div className="bar-top">
            <h3 id="promptfy-video-title">Promptfy intro</h3>
            <button type="button" aria-label="Close video" onClick={close}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </button>
          </div>
          <div className="frame">
            {open && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
                title="Promptfy intro video"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            )}
          </div>
          <a href={`https://youtu.be/${VIDEO_ID}`} target="_blank" rel="noopener noreferrer">
            Watch on YouTube
          </a>
        </div>
      </dialog>
    </>
  )
}
