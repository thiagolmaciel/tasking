"use client"

import { Toaster as Sonner } from "sonner"

const Toaster = () => {
  return (
    <Sonner
      position="top-center"
      className="win95-toaster"
      toastOptions={{
        className: "win95-toast",
        duration: 3000,
      }}
    />
  )
}

export { Toaster }
