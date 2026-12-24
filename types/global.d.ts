/// <reference types="next/image-types/global" />
// ^ next-env.d.ts is gitignored, so CI type checks need this for image imports
export {}

declare global {
  interface Window {
    __motionReady?: boolean
  }
}
