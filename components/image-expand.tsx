"use client"

import { useState } from "react"
import Image from "next/image"
import { XIcon } from "lucide-react"

interface ImageExpandProps {
  src: string
  alt: string
  className?: string
}

/**
 * ImageExpand — wraps an image in a clickable trigger that opens a
 * full-viewport overlay for viewing the image at full size.
 *
 * Clicking the image (or pressing Esc / clicking outside) closes the overlay.
 */
export function ImageExpand({ src, alt, className = "" }: ImageExpandProps) {
  const [open, setOpen] = useState(false)
  const [imgSrc, setImgSrc] = useState(src)

  const handleError = () => {
    setImgSrc("/logo.png")
  }

  return (
    <>
      {/* Thumbnail / trigger */}
      <div
        className={`relative w-full cursor-zoom-in ${className}`}
        onClick={() => setOpen(true)}
      >
        <Image src={imgSrc} alt={alt} fill className="object-cover" onError={handleError} />
      </div>

      {/* Full-size overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative h-[80vh] w-[90vw] max-w-[90vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={imgSrc} alt={alt} fill className="object-contain" onError={handleError} />
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 rounded-full p-2 text-white hover:bg-black/20"
              aria-label="Close"
            >
              <XIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
