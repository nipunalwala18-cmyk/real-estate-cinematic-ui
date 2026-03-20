import { useState, useEffect, useRef } from 'react'

export interface FrameLoaderResult {
  frames: HTMLImageElement[]
  progress: number   // 0–1 loading progress
  ready: boolean
  error: boolean
}

/**
 * Preloads all sequential JPEG frames from /frames/ezgif-frame-XXX.jpg
 * Returns loaded HTMLImageElement array for direct canvas drawImage use.
 */
export function useFrameLoader(totalFrames: number): FrameLoaderResult {
  const [frames, setFrames] = useState<HTMLImageElement[]>([])
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(false)
  const loadedRef = useRef(0)

  useEffect(() => {
    const imgs: HTMLImageElement[] = new Array(totalFrames)
    loadedRef.current = 0
    let failed = false

    const timeout = setTimeout(() => {
      if (!ready) setError(true)
    }, 10_000)

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image()
      const idx = i
      const num = String(i + 1).padStart(3, '0')
      img.src = `/frames/ezgif-frame-${num}.jpg`

      img.onload = () => {
        imgs[idx] = img
        loadedRef.current++
        setProgress(loadedRef.current / totalFrames)
        if (loadedRef.current === totalFrames) {
          clearTimeout(timeout)
          setFrames([...imgs])
          setReady(true)
        }
      }

      img.onerror = () => {
        if (!failed) {
          failed = true
          clearTimeout(timeout)
          setError(true)
        }
      }
    }

    return () => clearTimeout(timeout)
  }, [totalFrames])

  return { frames, progress, ready, error }
}
